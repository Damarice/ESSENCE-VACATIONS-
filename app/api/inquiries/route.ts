import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const ENQUIRY_TYPES = ["contact", "travel-planning", "itinerary", "destination", "experience"] as const;
const ENQUIRY_LABELS: Record<(typeof ENQUIRY_TYPES)[number], string> = {
  contact: "Contact Form Submission",
  "travel-planning": "Travel Planning Request",
  itinerary: "Safari Booking Enquiry",
  destination: "Destination Enquiry",
  experience: "Experience Enquiry",
};

type EnquiryType = (typeof ENQUIRY_TYPES)[number];
type RateLimit = { count: number; resetAt: number };
type ValidatedInquiry = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  adults: number;
  children: number;
  month: string;
  duration: string;
  styles: string[];
  destinations: string;
  budget: string;
  message: string;
  enquiryType: EnquiryType;
  context: string;
  website: string;
};

const requestsByIp = new Map<string, RateLimit>();

class ValidationError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readSingleLine(
  input: Record<string, unknown>,
  key: string,
  label: string,
  maxLength: number,
  required = false,
): string {
  const value = input[key];
  if (value === undefined && !required) return "";
  if (typeof value !== "string") throw new ValidationError(`${label} is invalid.`);

  const text = value.trim();
  if (required && !text) throw new ValidationError(`${label} is required.`);
  if (text.length > maxLength) throw new ValidationError(`${label} is too long.`);
  if (/[\u0000-\u001f\u007f]/.test(text)) throw new ValidationError(`${label} contains invalid characters.`);
  return text;
}

function readMessage(input: Record<string, unknown>): string {
  const value = input.message;
  if (value === undefined) return "";
  if (typeof value !== "string") throw new ValidationError("Additional requests are invalid.");

  const message = value.replace(/\r\n?/g, "\n").trim();
  if (message.length > 5000) throw new ValidationError("Additional requests must be 5,000 characters or fewer.");
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)) {
    throw new ValidationError("Additional requests contain invalid characters.");
  }
  return message;
}

function readInteger(
  input: Record<string, unknown>,
  key: string,
  label: string,
  minimum: number,
  maximum: number,
): number {
  const value = input[key];
  if (typeof value !== "number" || !Number.isInteger(value) || value < minimum || value > maximum) {
    throw new ValidationError(`${label} must be a whole number between ${minimum} and ${maximum}.`);
  }
  return value;
}

function validateInquiry(input: unknown): ValidatedInquiry {
  if (!isRecord(input)) throw new ValidationError("The submitted enquiry is invalid.");

  const firstName = readSingleLine(input, "firstName", "First name", 80, true);
  const lastName = readSingleLine(input, "lastName", "Last name", 80, true);
  const email = readSingleLine(input, "email", "Email address", 254, true);
  if (!EMAIL_PATTERN.test(email)) throw new ValidationError("Enter a valid email address.");
  const adults = readInteger(input, "adults", "Adults", 1, 100);
  const children = readInteger(input, "children", "Children", 0, 100);
  if (adults + children > 100) throw new ValidationError("The total number of travellers cannot exceed 100.");

  const rawType = input.enquiryType;
  if (typeof rawType !== "string" || !ENQUIRY_TYPES.includes(rawType as EnquiryType)) {
    throw new ValidationError("The enquiry type is invalid.");
  }
  const enquiryType = rawType as EnquiryType;
  const context = readSingleLine(input, "context", "Enquiry context", 160);
  if ((enquiryType === "itinerary" || enquiryType === "destination" || enquiryType === "experience") && !context) {
    throw new ValidationError("The enquiry context is required.");
  }

  const rawStyles = input.styles === undefined ? [] : input.styles;
  if (!Array.isArray(rawStyles) || rawStyles.length > 10) {
    throw new ValidationError("The selected travel styles are invalid.");
  }
  const styles = rawStyles.map((style: unknown) => {
    if (typeof style !== "string") throw new ValidationError("The selected travel styles are invalid.");
    const text = style.trim();
    if (!text || text.length > 40 || /[\u0000-\u001f\u007f]/.test(text)) {
      throw new ValidationError("The selected travel styles are invalid.");
    }
    return text;
  });

  return {
    firstName,
    lastName,
    email,
    phone: readSingleLine(input, "phone", "Phone number", 40),
    adults,
    children,
    month: readSingleLine(input, "month", "Travel date", 80),
    duration: readSingleLine(input, "duration", "Duration", 40),
    styles,
    destinations: readSingleLine(input, "destinations", "Destination", 300),
    budget: readSingleLine(input, "budget", "Budget", 40),
    message: readMessage(input),
    enquiryType,
    context,
    website: readSingleLine(input, "website", "Website", 120),
  };
}

function clientAddress(request: Request): string {
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function retryAfterSeconds(address: string): number | undefined {
  const now = Date.now();
  for (const [key, limit] of requestsByIp) {
    if (limit.resetAt <= now) requestsByIp.delete(key);
  }

  const current = requestsByIp.get(address);
  if (current && current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  }

  if (!current) {
    if (requestsByIp.size >= 10_000) {
      const oldestAddress = requestsByIp.keys().next().value;
      if (oldestAddress) requestsByIp.delete(oldestAddress);
    }
    requestsByIp.set(address, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    current.count += 1;
  }
  return undefined;
}

function smtpSettings() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const secureValue = process.env.SMTP_SECURE;
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const recipient = process.env.CONTACT_EMAIL?.trim();

  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    (secureValue !== "true" && secureValue !== "false") ||
    (port === 465 && secureValue !== "true") ||
    !user ||
    !password ||
    !recipient ||
    !EMAIL_PATTERN.test(user) ||
    !EMAIL_PATTERN.test(recipient)
  ) {
    return null;
  }

  return { host, port, secure: secureValue === "true", user, password, recipient };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Submit the enquiry using the website form." }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "The submitted enquiry is too large." }, { status: 413 });
  }

  const waitSeconds = retryAfterSeconds(clientAddress(request));
  if (waitSeconds) {
    return NextResponse.json(
      { error: "Too many enquiries were submitted. Please try again later." },
      { status: 429, headers: { "Retry-After": String(waitSeconds) } },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "The submitted enquiry could not be read." }, { status: 400 });
  }
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "The submitted enquiry is too large." }, { status: 413 });
  }

  let input: unknown;
  try {
    input = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "The submitted enquiry is not valid JSON." }, { status: 400 });
  }

  let enquiry: ValidatedInquiry;
  try {
    enquiry = validateInquiry(input);
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }

  if (enquiry.website) {
    return NextResponse.json({ error: "Unable to accept this enquiry. Please review the form and try again." }, { status: 400 });
  }

  const settings = smtpSettings();
  if (!settings) {
    return NextResponse.json(
      { error: "The enquiry service is not configured yet. Please email or WhatsApp us directly." },
      { status: 503 },
    );
  }

  const fullName = `${enquiry.firstName} ${enquiry.lastName}`;
  const context = enquiry.context.replace(/\s+/g, " ").slice(0, 120);
  const experienceContext = context.toLowerCase();
  const isNamedExperience =
    enquiry.enquiryType === "experience" &&
    (experienceContext === "safari" || experienceContext === "honeymoon" || experienceContext === "baecations");
  const enquiryLabel =
    enquiry.enquiryType === "experience" && experienceContext === "safari"
      ? "Safari Booking Enquiry"
      : enquiry.enquiryType === "experience" && experienceContext === "honeymoon"
        ? "Honeymoon Enquiry"
        : enquiry.enquiryType === "experience" && experienceContext === "baecations"
          ? "Baecation Enquiry"
          : ENQUIRY_LABELS[enquiry.enquiryType];
  const subject = [
    `New ${enquiryLabel}`,
    isNamedExperience ? "" : context,
    "The Essence Vacations",
  ].filter(Boolean).join(" - ");
  const submittedAt = new Date().toISOString();
  const text = [
    `Enquiry type: ${enquiryLabel}`,
    `Full name: ${fullName}`,
    `Email address: ${enquiry.email}`,
    `Phone / WhatsApp: ${enquiry.phone || "Not provided"}`,
    `Travel date: ${enquiry.month || "Not provided"}`,
    `Number of travellers: ${enquiry.adults + enquiry.children} (adults: ${enquiry.adults}, children: ${enquiry.children})`,
    `Destination(s): ${enquiry.destinations || "Not provided"}`,
    `Itinerary / page context: ${context || "Not provided"}`,
    `Duration: ${enquiry.duration || "Not provided"}`,
    `Travel styles: ${enquiry.styles.length ? enquiry.styles.join(", ") : "Not provided"}`,
    `Budget: ${enquiry.budget || "Not provided"}`,
    "",
    "Additional requests:",
    enquiry.message || "Not provided",
    "",
    `Submitted at (UTC): ${submittedAt}`,
  ].join("\n");

  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: { user: settings.user, pass: settings.password },
  });

  try {
    const result = await transporter.sendMail({
      from: { name: "The Essence Vacations", address: settings.user },
      to: settings.recipient,
      replyTo: { name: fullName, address: enquiry.email },
      subject,
      text,
    });
    const accepted = result.accepted.some(
      (recipient) => recipient.toLowerCase() === settings.recipient.toLowerCase(),
    );
    if (!accepted) {
      return NextResponse.json(
        { error: "The mail service did not accept your enquiry. Please try again later." },
        { status: 502 },
      );
    }
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
        ? error.code
        : "UNKNOWN";
    console.error("SMTP enquiry submission failed", { code });
    return NextResponse.json(
      { error: "We could not send your enquiry right now. Please try again later or contact us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "Your enquiry was accepted for delivery." }, { status: 200 });
}

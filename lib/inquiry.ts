export type InquiryType = "contact" | "travel-planning" | "itinerary" | "destination" | "experience";

export interface InquiryPayload {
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
  enquiryType: InquiryType;
  context: string;
  website: string;
}

export type InquiryResult =
  | { success: true }
  | { success: false; message: string };

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  try {
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "Unable to send your enquiry right now. Please try again or contact us directly.";
      return { success: false, message };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      message: "Unable to connect to the enquiry service. Please try again or contact us directly.",
    };
  }
}

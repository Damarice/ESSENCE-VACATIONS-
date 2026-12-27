"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { WhatsAppButton } from "./WhatsAppButton";

const ChatBot = dynamic(() => import("./ChatBot").then((module) => ({ default: module.ChatBot })), { ssr: false });

export function LazyWidgets() {
  const [chatReady, setChatReady] = useState(false);

  useEffect(() => {
    const idle = window.requestIdleCallback;
    if (idle) {
      const handle = idle(() => setChatReady(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(() => setChatReady(true), 2500);
    return () => window.clearTimeout(handle);
  }, []);

  return (
    <>
      {chatReady ? <ChatBot /> : null}
      <WhatsAppButton />
    </>
  );
}

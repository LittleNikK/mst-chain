import React from "react";
import type { Metadata } from "next";
import { ProtocolContent } from "@/components/solutions/ProtocolContent";

export const metadata: Metadata = {
  title: "Protocol Stack",
  description:
    "Explore the MST Blockchain Protocol Stack: SARAL Protocol, WASMify, and FortunX.",
};

export default function ProtocolPage() {
  return <ProtocolContent />;
}

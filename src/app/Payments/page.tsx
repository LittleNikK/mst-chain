import React from "react";
import type { Metadata } from "next";
import PaymentsPage from "@/usecases/Payments/page";

export const metadata: Metadata = {
  title: "RWA & Payments",
  description:
    "Tokenise real-world assets, accept payments and settle value on MST Blockchain.",
};

export default function PaymentsRoutePage() {
  return (
    <main className="flex-1 bg-[#050507] text-[#F5F5F5] overflow-x-clip">
      <PaymentsPage />
    </main>
  );
}

import React from "react";
import type { Metadata } from "next";
import TokenizationPage from "@/usecases/tokenization/page";

export const metadata: Metadata = {
  title: "Tokenization & RWA",
  description:
    "Tokenise real-world assets, accept payments and settle value on MST Blockchain.",
};

export default function TokenizationRoutePage() {
  return (
    <main className="flex-1 bg-[#050507] text-[#F5F5F5] overflow-x-clip">
      <TokenizationPage />
    </main>
  );
}


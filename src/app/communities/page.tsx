import React from "react";
import type { Metadata } from "next";
import { CommunitiesContent } from "@/components/solutions/CommunitiesContent";

export const metadata: Metadata = {
  title: "Communities",
  description:
    "MST runs on Proof of Staked Authority. Run a full validator or co-own one through the fractional validator portal.",
};

export default function CommunitiesPage() {
  return <CommunitiesContent />;
}

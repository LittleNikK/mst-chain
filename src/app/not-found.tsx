import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 bg-[#131314] text-[#F5F5F5] flex items-center justify-center py-24 px-6">
      <div className="text-center flex flex-col items-center gap-4">
        <h1 className="type-headline-md text-[#FFFFFF]">
          404 <span className="text-[#E22B35]">—</span> Page Not Found
        </h1>
        <Link
          href="/"
          className="type-body-sm text-[#C6CCCD] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

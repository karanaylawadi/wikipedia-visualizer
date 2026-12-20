import { ResultsSearch } from "@/field/Search";
import { Suspense } from "react";
import type { ReactNode } from "react";

export default function ResultsLayout({ children }: { children: ReactNode }) {
  return (
    <main className="reader">
      <Suspense fallback={null}>
        <ResultsSearch />
      </Suspense>
      {children}
    </main>
  );
}

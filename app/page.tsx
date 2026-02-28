import React from "react";
import ValidationForm from "@/components/ValidatorForm";
import type { HomePageProps } from "@/types";

function getServerConfig(): HomePageProps {
  const apiEndpoint =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/sort";

  const validationEndpoint =
    process.env.VALIDATION_ENDPOINT ??
    "https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task";

  return { apiEndpoint, validationEndpoint };
}

export default function HomePage() {
  const { apiEndpoint, validationEndpoint } = getServerConfig();

  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-[600px]">
        <header className="mb-12 animate-slide-down">
          <p className="font-mono text-[0.9rem] tracking-[0.18em] uppercase text-[#3e3e3e] mb-5">
            Made By Emmanuel
          </p>
          <h1 className="font-syne font-extrabold text-[clamp(2.4rem,7vw,3.4rem)] leading-none tracking-tight text-[#d8d4cc]">
            API Validator
          </h1>
          <p className="font-mono text-[0.75rem] text-[#323232] mt-4 leading-relaxed">
            Sort-characters endpoint tester. Run locally via server action, or
            submit to One Eleven after deploying to Vercel.
          </p>
        </header>

        <ValidationForm validationEndpoint={validationEndpoint} />

        <p className="mt-8 font-mono text-[0.63rem] text-[#282828] text-center tracking-[0.04em] animate-fade-up-delayed">
          {apiEndpoint}
        </p>
      </div>
    </main>
  );
}

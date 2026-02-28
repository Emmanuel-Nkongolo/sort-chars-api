"use client";

import { useState } from "react";
import { sortAction } from "@/lib/actions/sort.action";
import type {
  ActionState,
  ExternalValidationResponse,
  HomePageProps,
} from "@/types";

interface FormState {
  email: string;
  url: string;
  testInput: string;
}

type validationStatus = "idle" | "loading" | "success" | "error";

interface ValidationResult {
  status: validationStatus;
  data: string | null;
}

const inputClass =
  "w-full bg-[#1a1a1a] border-2 border-[#383838] rounded px-4 py-3.5 font-mono text-[0.9rem] text-[#f0ece4] placeholder-[#555] outline-none transition-all duration-200 focus:border-[#e0251a] focus:bg-[#1e1e1e]";

const secondaryBtnClass =
  "w-full mt-2 bg-[#242424] hover:bg-[#2c2c2c] disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#444] text-[#f0ece4] font-syne font-bold text-[0.85rem] tracking-[0.1em] uppercase rounded py-3.5 transition-all duration-200 hover:border-[#666]";

const primaryBtnClass =
  "w-full mt-2 bg-[#e0251a] hover:bg-[#c41f15] disabled:bg-[#6b120e] disabled:cursor-not-allowed text-white font-syne font-bold text-[0.85rem] tracking-[0.1em] uppercase rounded py-3.5 transition-all duration-200 shadow-lg shadow-red-950/30";

export default function ValidatorForm({
  validationEndpoint,
}: Pick<HomePageProps, "validationEndpoint">) {
  const [form, setForm] = useState<FormState>({
    email: "",
    url: "",
    testInput: "",
  });
  const [actionState, setActionState] = useState<ActionState>({
    status: "idle",
  });
  const [actionLoading, setActionLoading] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    status: "idle",
    data: null,
  });
  const [validationLoading, setValidationLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // ── Server Action: test the sort locally ────────────────────────────────
  async function handleSortTest(
    e: React.SubmitEvent<HTMLFormElement>,
  ): Promise<void> {
    e.preventDefault();
    if (!form.testInput.trim()) return;
    setActionLoading(true);
    setActionState({ status: "idle" });
    try {
      const result = await sortAction(form.testInput);
      if ("word" in result) {
        setActionState({ status: "success", word: result.word });
      } else {
        setActionState({ status: "error", error: result.error });
      }
    } catch (err: unknown) {
      setActionState({
        status: "error",
        error: err instanceof Error ? err.message : "Unexpected error.",
      });
    } finally {
      setActionLoading(false);
    }
  }

  async function handleValidation(
    e: React.SubmitEvent<HTMLFormElement>,
  ): Promise<void> {
    e.preventDefault();
    const { email, url } = form;
    if (!email.trim() || !url.trim()) {
      setValidationResult({
        status: "error",
        data: JSON.stringify({ error: "Please fill in both fields." }, null, 2),
      });
      return;
    }
    setValidationLoading(true);
    setValidationResult({ status: "idle", data: null });
    const target = `${validationEndpoint}?url=${encodeURIComponent(url)}&email=${encodeURIComponent(email)}`;
    try {
      const res = await fetch(target);
      const text = await res.text();
      let pretty = text;
      try {
        const parsed: ExternalValidationResponse = JSON.parse(text);
        pretty = JSON.stringify(parsed, null, 2);
      } catch {}
      setValidationResult({
        status: res.ok ? "success" : "error",
        data: pretty,
      });
    } catch (err: unknown) {
      setValidationResult({
        status: "error",
        data: JSON.stringify(
          { error: err instanceof Error ? err.message : "Unknown error." },
          null,
          2,
        ),
      });
    } finally {
      setValidationLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Section 1: Local Sort Tester (Server Action)  */}
      <div className="bg-[#111111] border border-[#2a2a2a] rounded-md p-8 animate-fade-up">
        <div className="flex items-center gap-3 mb-7">
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-[#1e1e1e] border border-[#333] font-mono text-[0.6rem] text-[#666]">
            01
          </span>
          <h2 className="font-syne font-bold text-[1rem]">Test Sort Locally</h2>
          <span className="ml-auto font-mono text-[0.6rem] px-2.5 py-1 rounded-sm bg-[#1a1a1a] border border-[#2e2e2e] text-[#555]">
            server action — no HTTP
          </span>
        </div>

        <form onSubmit={handleSortTest} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="testInput"
              className="block font-mono text-[0.72rem] tracking-[0.1em] uppercase text-[#888] mb-2"
            >
              Input String
            </label>
            <input
              id="testInput"
              name="testInput"
              type="text"
              value={form.testInput}
              onChange={handleChange}
              placeholder='e.g. "example"'
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={actionLoading}
            className={secondaryBtnClass}
          >
            {actionLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="spinner" />
                Running...
              </span>
            ) : (
              "Run Sort Action"
            )}
          </button>
        </form>

        {actionState.status !== "idle" && (
          <div className="mt-6 pt-6 border-t border-[#1e1e1e]">
            <p className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-[#555] mb-3">
              Output
            </p>
            <pre
              className={`bg-[#0d0d0d] border border-[#2a2a2a] rounded p-4 font-mono text-[0.78rem] leading-relaxed whitespace-pre-wrap ${
                actionState.status === "success"
                  ? "text-green-300"
                  : "text-red-400"
              }`}
            >
              {actionState.status === "success"
                ? JSON.stringify({ word: actionState.word }, null, 2)
                : JSON.stringify({ error: actionState.error }, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Section 2: One Eleven Validator */}
      <div className="bg-[#111111] border border-[#2a2a2a] rounded-md p-8 animate-fade-up-delayed">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-[#1e1e1e] border border-[#333] font-mono text-[0.6rem] text-[#666]">
            02
          </span>
          <h2 className="font-syne font-bold text-[1rem]">
            One Eleven Validator
          </h2>
        </div>

        {/* Deploy reminder banner */}
        <div className="mb-7 flex gap-3 bg-[#1a1400] border border-[#3a2e00] rounded px-4 py-3">
          <span className="text-yellow-500 text-[0.9rem] mt-0.5">⚠</span>
          <p className="font-mono text-[0.7rem] text-[#a89060] leading-relaxed">
            Your API must be{" "}
            <strong className="text-yellow-400">deployed to Vercel</strong>{" "}
            before this works. One Eleven&apos;s server cannot reach localhost —
            paste your live URL below.
          </p>
        </div>

        <form onSubmit={handleValidation} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[0.72rem] tracking-[0.1em] uppercase text-[#888] mb-2"
            >
              Your Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="url"
              className="block font-mono text-[0.72rem] tracking-[0.1em] uppercase text-[#888] mb-2"
            >
              Deployed API URL
            </label>
            <input
              id="url"
              name="url"
              type="url"
              value={form.url}
              onChange={handleChange}
              placeholder="https://your-project.vercel.app/api/sort"
              autoComplete="off"
              className={inputClass}
            />
            <p className="mt-2 font-mono text-[0.65rem] text-[#555]">
              Include the full path:{" "}
              <span className="text-[#777]">/api/sort</span>
            </p>
          </div>

          <button
            type="submit"
            disabled={validationLoading}
            className={primaryBtnClass}
          >
            {validationLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="spinner" />
                Validating...
              </span>
            ) : (
              "Run Validation →"
            )}
          </button>
        </form>

        {(validationResult.status === "success" ||
          validationResult.status === "error") && (
          <div className="mt-6 pt-6 border-t border-[#1e1e1e]">
            <div className="flex items-center gap-3 mb-4">
              <p className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-[#555]">
                Response
              </p>
              {validationResult.status === "success" ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] px-2.5 py-1 rounded-sm bg-green-950/60 text-green-400 border border-green-900/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  SUCCESS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] px-2.5 py-1 rounded-sm bg-red-950/60 text-red-400 border border-red-900/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  ERROR
                </span>
              )}
            </div>
            <pre
              className={`bg-[#0d0d0d] border border-[#2a2a2a] rounded p-4 font-mono text-[0.78rem] overflow-x-auto whitespace-pre-wrap break-all leading-relaxed ${
                validationResult.status === "success"
                  ? "text-green-300"
                  : "text-red-400"
              }`}
            >
              {validationResult.data}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

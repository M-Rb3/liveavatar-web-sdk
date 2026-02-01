"use client";

import { useMemo, useState } from "react";
import { LiveAvatarSession } from "./LiveAvatarSession";
import { SessionInteractivityMode } from "@heygen/liveavatar-web-sdk";

export type SessionMode = "FULL" | "FULL_PTT" | "CUSTOM";

export const LiveAvatarDemo = () => {
  const [sessionToken, setSessionToken] = useState("");
  const [mode, setMode] = useState<SessionMode>("CUSTOM");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const handleStart = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/start-custom-session", {
        method: "POST",
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error ?? "Failed to start session");
        return;
      }
      const { session_token } = await res.json();
      setSessionToken(session_token);
      setMode("CUSTOM");
      setPopupOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const onSessionStopped = () => {
    setSessionToken("");
    setPopupOpen(false);
  };

  const voiceChatConfig = useMemo(() => {
    if (mode === "FULL_PTT") {
      return {
        mode: SessionInteractivityMode.PUSH_TO_TALK,
      };
    }
    return true;
  }, [mode]);

  return (
    <>
      {/* Floating start button — bottom right, modern chat-support style */}
      <button
        type="button"
        onClick={handleStart}
        disabled={loading}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-white shadow-lg ring-1 ring-slate-700/50 transition hover:scale-105 hover:bg-slate-700 hover:shadow-xl disabled:opacity-70"
        aria-label="Start avatar call"
        title="Talk to avatar"
      >
        {loading ? (
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 7l-7 5 7 5V7z" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          </svg>
        )}
      </button>

      {error && (
        <div className="fixed bottom-24 right-6 z-50 max-w-xs rounded-xl bg-red-500/95 px-4 py-3 text-sm text-white shadow-lg backdrop-blur">
          {error}
        </div>
      )}

      {/* Popup: avatar + overlay controls */}
      {popupOpen && sessionToken && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onSessionStopped()}
        >
          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-slate-700/50"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onSessionStopped}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="relative flex min-h-0 flex-1">
              <LiveAvatarSession
                mode={mode}
                sessionAccessToken={sessionToken}
                voiceChatConfig={voiceChatConfig}
                onSessionStopped={onSessionStopped}
                overlayControls
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

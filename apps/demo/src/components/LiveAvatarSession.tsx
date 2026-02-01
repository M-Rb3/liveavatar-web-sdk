"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LiveAvatarContextProvider,
  useSession,
  useTextChat,
  useVoiceChat,
} from "../liveavatar";
import { SessionState, VoiceChatConfig } from "@heygen/liveavatar-web-sdk";
import { useAvatarActions } from "../liveavatar/useAvatarActions";
import { SessionMode } from "./LiveAvatarDemo";

const CallControlButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  danger?: boolean;
  title: string;
  children: React.ReactNode;
}> = ({ onClick, disabled, active, danger, title, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    title={title}
    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition disabled:opacity-50 ${
      danger
        ? "bg-red-500 text-white hover:bg-red-400"
        : active
          ? "bg-white/25 text-white hover:bg-white/35"
          : "bg-white/15 text-white hover:bg-white/25"
    }`}
  >
    {children}
  </button>
);

const LiveAvatarSessionComponent: React.FC<{
  mode: SessionMode;
  onSessionStopped: () => void;
  overlayControls?: boolean;
}> = ({ mode, onSessionStopped, overlayControls }) => {
  const [message, setMessage] = useState("");
  const {
    sessionState,
    isStreamReady,
    startSession,
    stopSession,
    attachElement,
  } = useSession();
  const {
    isMuted,
    isActive,
    isLoading,
    start,
    stop,
    mute,
    unmute,
  } = useVoiceChat();

  const avatarActionsMode = mode === "FULL_PTT" ? "FULL" : mode;
  const { startListening, stopListening } = useAvatarActions(avatarActionsMode);
  const textChatMode = mode === "FULL_PTT" ? "FULL" : mode;
  const { sendMessage } = useTextChat(textChatMode);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (sessionState === SessionState.DISCONNECTED) {
      onSessionStopped();
    }
  }, [sessionState, onSessionStopped]);

  useEffect(() => {
    if (isStreamReady && videoRef.current) {
      attachElement(videoRef.current);
    }
  }, [attachElement, isStreamReady]);

  useEffect(() => {
    if (sessionState === SessionState.INACTIVE) {
      startSession();
    }
  }, [startSession, sessionState]);

  const voiceControls = (mode === "FULL" || mode === "CUSTOM") && (
    <>
      <CallControlButton
        onClick={() => (isActive ? stop() : start())}
        disabled={isLoading}
        active={isActive}
        title={isActive ? "Stop voice" : "Start voice"}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 1a3 3 0 0 1 3 3v8a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      </CallControlButton>
      {isActive && (
        <CallControlButton
          onClick={() => (isMuted ? unmute() : mute())}
          active={!isMuted}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 1a3 3 0 0 1 3 3v8a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          )}
        </CallControlButton>
      )}
      <CallControlButton onClick={startListening} title="Start listening">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      </CallControlButton>
      <CallControlButton onClick={stopListening} title="Stop listening">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      </CallControlButton>
    </>
  );

  /* Popup layout: video fills container, controls overlay at bottom */
  if (overlayControls) {
    return (
      <div className="relative flex min-h-0 flex-1 flex-col">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full object-contain bg-black"
        />
        {/* Overlay control bar at bottom of avatar */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {voiceControls}
            <CallControlButton onClick={() => stopSession()} danger title="End call">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 4l-10 7v2l10 7V4z" />
                <path d="M2 4l10 7v2L2 20V4z" />
              </svg>
            </CallControlButton>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message…"
              className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/30"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage(message);
                  setMessage("");
                }
              }}
            />
            <button
              type="button"
              onClick={() => {
                sendMessage(message);
                setMessage("");
              }}
              className="shrink-0 rounded-full bg-white/20 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/30"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* Fallback: full-page layout with bar below video */
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4">
        <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black">
          <video ref={videoRef} autoPlay playsInline className="h-full w-full object-contain" />
        </div>
      </div>
      <div className="shrink-0 border-t border-slate-700/50 bg-slate-800/80 px-4 py-4">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3">
          {voiceControls}
          <CallControlButton onClick={() => stopSession()} danger title="End call">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 4l-10 7v2l10 7V4z" />
              <path d="M2 4l10 7v2L2 20V4z" />
            </svg>
          </CallControlButton>
        </div>
        <div className="mx-auto mt-3 flex max-w-2xl gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message…"
            className="min-w-0 flex-1 rounded-full border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage(message);
                setMessage("");
              }
            }}
          />
          <button
            type="button"
            onClick={() => {
              sendMessage(message);
              setMessage("");
            }}
            className="shrink-0 rounded-full bg-slate-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-500"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export const LiveAvatarSession: React.FC<{
  mode: SessionMode;
  sessionAccessToken: string;
  onSessionStopped: () => void;
  voiceChatConfig?: boolean | VoiceChatConfig;
  overlayControls?: boolean;
}> = ({ mode, sessionAccessToken, onSessionStopped, voiceChatConfig = true, overlayControls }) => {
  return (
    <LiveAvatarContextProvider
      sessionAccessToken={sessionAccessToken}
      voiceChatConfig={voiceChatConfig}
    >
      <LiveAvatarSessionComponent
        mode={mode}
        onSessionStopped={onSessionStopped}
        overlayControls={overlayControls}
      />
    </LiveAvatarContextProvider>
  );
};

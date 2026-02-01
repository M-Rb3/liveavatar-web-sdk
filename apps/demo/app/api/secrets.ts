export const API_KEY = process.env.NEXT_PUBLIC_HEYGENAI_API_KEY || "";
export const API_URL = "https://api.liveavatar.com";
export const AVATAR_ID = "dd73ea75-1218-4ef3-92ce-606d5f7fbc0a";

// When true, we will call everything in Sandbox mode.
// Useful for integration and development.
export const IS_SANDBOX = true;

// FULL MODE Customizations
// Wayne's avatar voice and context
export const VOICE_ID = "c2527536-6d1f-4412-a643-53a3497dada9";
export const CONTEXT_ID = "d9484f36-9b18-4b43-85ef-9f1be5c82233";
export const LANGUAGE = "en";

// CUSTOM MODE Customizations
export const ELEVENLABS_API_KEY = process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY || "";
export const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY";

// Optional: use your own LiveKit for CUSTOM mode (voice input).
// If set, these are sent when creating the CUSTOM session token.
// Leave empty to use HeyGen-hosted LiveKit (if the API returns livekit_url/token in the session start response).
export const LIVEKIT_URL = process.env.LIVEKIT_URL || "";
export const LIVEKIT_ROOM = process.env.LIVEKIT_ROOM || "";
export const LIVEKIT_CLIENT_TOKEN = process.env.LIVEKIT_CLIENT_TOKEN || "";

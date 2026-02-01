import { LiveAvatarDemo } from "../../src/components/LiveAvatarDemo";

/**
 * Live call view for iframe embedding.
 * Embed on any site with:
 *   <iframe src="https://your-demo-url/embed" width="800" height="600" allow="microphone" title="Live Avatar"></iframe>
 */
export default function EmbedPage() {
  return (
    <main className="flex h-screen w-full min-h-[400px] flex-col bg-slate-900">
      <LiveAvatarDemo />
    </main>
  );
}

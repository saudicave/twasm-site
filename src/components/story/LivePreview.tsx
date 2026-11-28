"use client";

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { useRouter } from "next/navigation";

/** In the admin's preview pane: re-render the page each time the editor autosaves. */
export function LivePreview({ serverURL }: { serverURL: string }) {
  const router = useRouter();
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <a href="/preview/exit" className="fixed bottom-4 left-4 z-[60] rounded-full bg-[#0e4b3b] px-4 py-2 text-sm text-[#e7e3de] shadow-lg">
        معاينة المسودة · خروج
      </a>
    </>
  );
}

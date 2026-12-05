"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { CreativeBackground } from "./CreativeUI";
import { CreativeLoader } from "./CreativeLoader";
import { CreativeNavbar } from "./CreativeNavbar";
import { CreativeFooter } from "./CreativeFooter";

export function CreativePublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isClientPortal = pathname.startsWith("/video-editor/client-portal");

  if (isClientPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <CreativeBackground />
      <CreativeLoader />
      <CreativeNavbar />
      <main className="relative z-10 flex-1">{children}</main>
      <CreativeFooter />
    </>
  );
}

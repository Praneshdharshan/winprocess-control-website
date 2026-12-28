"use client";

import { useEffect } from "react";

// Stops the page behind a full-screen menu or dialog from scrolling on phones and tablets.
// The .scroll-locked rule in globals.css only applies below the desktop breakpoint.
export default function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;
    document.body.classList.add("scroll-locked");
    return () => document.body.classList.remove("scroll-locked");
  }, [locked]);
}

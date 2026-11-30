"use client";

import { useEffect } from "react";
import { rememberFirstTouch } from "@/lib/firstTouch";

/** Renders nothing; keeps the first visit's campaign tags (lib/firstTouch.ts). Put it on landing pages. */
export default function FirstTouch() {
  useEffect(() => rememberFirstTouch(), []);
  return null;
}

"use client";

import { useEffect, useState } from "react";
import { whenIdle } from "@/helpers/idle";

/** False on the server and during hydration; true once the browser is idle (or `timeout` ms have passed). */
export function useIdle(timeout = 1500): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => whenIdle(() => setIdle(true), timeout), [timeout]);
  return idle;
}

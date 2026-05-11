"use client";

import { useEffect } from "react";

export function useExitIntent(callback: () => void) {
  useEffect(() => {
    function handleMouseLeave(event: MouseEvent) {
      if (event.clientY <= 0) callback();
    }

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [callback]);
}

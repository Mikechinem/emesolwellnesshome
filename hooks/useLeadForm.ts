"use client";

import { useState } from "react";

export function useLeadForm() {
  const [loading, setLoading] = useState(false);

  return {
    loading,
    setLoading,
  };
}

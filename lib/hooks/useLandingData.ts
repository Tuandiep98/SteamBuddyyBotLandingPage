"use client";

import { useEffect, useState } from "react";
import { fetchLandingData } from "@/lib/api/client";
import type { LandingData } from "@/lib/api/types";

export function useLandingData() {
  const [data, setData] = useState<LandingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLandingData()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}

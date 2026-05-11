type MetaCapiPayload = {
  eventName: string;
  eventId: string;
  sourceUrl?: string;
  userData?: Record<string, unknown>;
  customData?: Record<string, unknown>;
};

export async function sendMetaCapiEvent(payload: MetaCapiPayload) {
  const response = await fetch("/api/meta-capi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return response.json();
}

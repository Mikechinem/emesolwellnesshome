import type { LeadPayload } from "../../types/lead";

export async function saveLead(payload: LeadPayload) {
  console.log("New lead:", payload);

  return {
    success: true,
  };
}
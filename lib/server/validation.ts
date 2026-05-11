import type { LeadPayload } from "../../types/lead";

export function validateLeadPayload(payload: Partial<LeadPayload>) {
  if (!payload.fullName) return "Full name is required.";
  if (!payload.phone) return "Phone number is required.";
  if (!payload.state) return "State is required.";
  if (!payload.address) return "Delivery address is required.";
  if (!payload.packageId) return "Package selection is required.";
  if (!payload.paymentOption) return "Payment option is required.";

  return null;
}
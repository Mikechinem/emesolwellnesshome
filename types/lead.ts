export type LeadPayload = {
  fullName: string;
  phone: string;
  whatsapp?: string;
  state: string;
  address: string;
  packageId: string;
  paymentOption: string;
  sourcePage?: string;
};
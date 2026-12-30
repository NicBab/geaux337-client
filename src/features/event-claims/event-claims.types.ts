export type ClaimStatus = "PENDING" | "APPROVED" | "TRANSFERRED" | "REJECTED";
export type ClaimRecord = {
  id: string;
  status: ClaimStatus;
  reviewReason: string | null;
  createdAt: string;
  event: {
    id: string;
    title: string;
    venueName: string;
    startsAt: string | null;
  };
  application: { status: "PENDING" | "APPROVED" | "ACTIVE" | "REJECTED" };
};
export type ClaimApplication = {
  organization: string;
  contact_email: string;
  event_focus: string;
  message: string;
  smsConsent: true;
};

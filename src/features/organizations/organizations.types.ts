export type OrganizationMembership = {
  id: string;
  name: string;
  role: "OWNER" | "STAFF";
  permissions: readonly string[];
};

export type StaffInvitation = {
  id: string;
  organizationId: string;
  organizationName: string;
  expiresAt: string;
};

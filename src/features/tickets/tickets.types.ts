export type TicketStatus = "valid" | "used" | "refunded";
export type WalletTicket = {
  code: string;
  status: TicketStatus;
  qrImage?: string;
};
export type TicketOrder = {
  id: string;
  eventTitle: string;
  venue: string;
  city: string;
  startsAt: string;
  endsAt: string;
  paidCents: number;
  imageUrl?: string;
  tickets: WalletTicket[];
};
export type TicketCatalog = {
  orders: TicketOrder[];
  generatedAt: number;
  preview: boolean;
  unavailable: boolean;
};

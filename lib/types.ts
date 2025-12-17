export type KPI = {
  label: string;
  value: string;
  change?: string;
};

export enum SellerStatus {
  Pending = "Pending",
  Approved = "Approved",
  Rejected = "Rejected",
  Suspended = "Suspended"
}

export enum ProductStatus {
  Draft = "Draft",
  PendingReview = "PendingReview",
  Approved = "Approved",
  ChangesRequested = "ChangesRequested",
  Rejected = "Rejected",
  Disabled = "Disabled"
}

export enum OrderStatus {
  Pending = "Pending",
  Processing = "Processing",
  Shipped = "Shipped",
  Delivered = "Delivered",
  Cancelled = "Cancelled",
  Refunded = "Refunded",
  Disputed = "Disputed"
}

export enum PayoutStatus {
  Pending = "Pending",
  Scheduled = "Scheduled",
  Paid = "Paid",
  Failed = "Failed",
  OnHold = "OnHold"
}

export enum ReturnStatus {
  Requested = "Requested",
  Approved = "Approved",
  Rejected = "Rejected",
  Received = "Received",
  Refunded = "Refunded"
}

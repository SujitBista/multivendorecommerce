import {
  OrderStatus,
  PayoutStatus,
  ProductStatus,
  ReturnStatus,
  SellerStatus
} from "@/lib/types";

export const adminKpis = [
  { label: "GMV (30d)", value: "$502k", change: "+12%" },
  { label: "Commission", value: "$50.2k", change: "+9%" },
  { label: "Orders", value: "4,880", change: "+6%" },
  { label: "Pending Approvals", value: "18", change: "-4%" },
  { label: "Total Sellers", value: "320", change: "+3%" },
  { label: "Refunds", value: "$8.1k", change: "+2%" }
];

export const sellerKpis = [
  { label: "Revenue (30d)", value: "$12,420", change: "+8%" },
  { label: "Net After Commission", value: "$10,780", change: "+6%" },
  { label: "Payout Due", value: "$9,540", change: "-2%" },
  { label: "Orders This Week", value: "134", change: "+11%" }
];

export const sellerApprovals = [
  {
    id: "SEL-2033",
    name: "Pixel Hub",
    submittedAt: "2024-04-12",
    status: SellerStatus.Pending,
    docs: "License, Bank"
  },
  {
    id: "SEL-2034",
    name: "HomeCraft",
    submittedAt: "2024-04-11",
    status: SellerStatus.Pending,
    docs: "ID, Tax"
  },
  {
    id: "SEL-2035",
    name: "Urban Style",
    submittedAt: "2024-04-11",
    status: SellerStatus.Pending,
    docs: "ID, Bank"
  }
];

export const productApprovals = [
  {
    id: "PRD-5560",
    name: "Wireless Headphones",
    seller: "Pixel Hub",
    category: "Electronics",
    price: "$129",
    submittedAt: "2024-04-12",
    status: ProductStatus.PendingReview
  },
  {
    id: "PRD-5561",
    name: "Ceramic Cookware Set",
    seller: "HomeCraft",
    category: "Kitchen",
    price: "$189",
    submittedAt: "2024-04-10",
    status: ProductStatus.ChangesRequested
  },
  {
    id: "PRD-5562",
    name: "Cotton Tee",
    seller: "Urban Style",
    category: "Fashion",
    price: "$24",
    submittedAt: "2024-04-09",
    status: ProductStatus.PendingReview
  }
];

export const orders = [
  {
    id: "ORD-44112",
    customer: "Ada Lovelace",
    seller: "Pixel Hub",
    total: "$210.00",
    status: OrderStatus.Processing,
    placedAt: "2024-04-12"
  },
  {
    id: "ORD-44113",
    customer: "Grace Hopper",
    seller: "HomeCraft",
    total: "$98.00",
    status: OrderStatus.Shipped,
    placedAt: "2024-04-11"
  },
  {
    id: "ORD-44114",
    customer: "Alan Turing",
    seller: "Urban Style",
    total: "$58.00",
    status: OrderStatus.Delivered,
    placedAt: "2024-04-10"
  },
  {
    id: "ORD-44115",
    customer: "Linus Torvalds",
    seller: "Pixel Hub",
    total: "$340.00",
    status: OrderStatus.Disputed,
    placedAt: "2024-04-09"
  }
];

export const payouts = [
  {
    id: "PAY-2301",
    seller: "Pixel Hub",
    amount: "$5,400",
    status: PayoutStatus.Pending,
    scheduledAt: "2024-04-20"
  },
  {
    id: "PAY-2302",
    seller: "HomeCraft",
    amount: "$3,200",
    status: PayoutStatus.Scheduled,
    scheduledAt: "2024-04-18"
  },
  {
    id: "PAY-2303",
    seller: "Urban Style",
    amount: "$2,150",
    status: PayoutStatus.Paid,
    scheduledAt: "2024-04-10"
  }
];

export const commissionRules = [
  { scope: "Global Default", type: "Percent", value: "10%", active: true },
  { scope: "Electronics", type: "Percent", value: "12%", active: true },
  { scope: "HomeCraft (Seller)", type: "Percent", value: "8%", active: true },
  { scope: "Clearance", type: "Fixed", value: "$1.50", active: true }
];

export const returns = [
  {
    id: "RET-9901",
    orderId: "ORD-44112",
    item: "Wireless Headphones",
    reason: "Not working",
    status: ReturnStatus.Requested
  },
  {
    id: "RET-9902",
    orderId: "ORD-44113",
    item: "Ceramic Cookware",
    reason: "Damaged",
    status: ReturnStatus.Approved
  }
];

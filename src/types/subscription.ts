import type { SubscriptionCategory } from "@/constants/subscription-categories";

export type Subscription = {
  id: string;
  name: string;
  price: number;
  billingCycle: BillingCycle;
  nextBillingDate: string;
  category: SubscriptionCategory;
  postTrialPrice: number | null;
  postTrialBillingCycle: "monthly" | "yearly" | null;
};

export type BillingCycle = "monthly" | "yearly" | "trial";

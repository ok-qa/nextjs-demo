import type { SubscriptionCategory } from "@/constants/subscription-categories";

export type Subscription = {
  id: string;
  name: string;
  price: number;
  billingCycle: "monthly" | "yearly" | "trial";
  nextBillingDate: string;
  category: SubscriptionCategory;
};

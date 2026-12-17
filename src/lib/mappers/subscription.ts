import { isSubscriptionCategory } from "@/constants/subscription-categories";
import type { Subscription } from "@/types/subscription";

type SubscriptionDatabaseRecord = {
  id: string;
  name: string;
  price: number;
  billingCycle: string;
  nextBillingDate: Date;
  category: string;
  postTrialPrice: number | null;
  postTrialBillingCycle: string | null;
};

function mapPostTrialBillingCycle(
  value: string | null,
): "monthly" | "yearly" | null {
  if (value === "monthly" || value === "yearly") {
    return value;
  }

  return null;
}

export function mapSubscription(
  subscription: SubscriptionDatabaseRecord,
): Subscription {
  return {
    id: subscription.id,
    name: subscription.name,
    price: subscription.price,
    billingCycle: subscription.billingCycle as "monthly" | "yearly" | "trial",
    nextBillingDate: subscription.nextBillingDate.toISOString().split("T")[0],
    category: isSubscriptionCategory(subscription.category)
      ? subscription.category
      : "other",
    postTrialPrice: subscription.postTrialPrice,
    postTrialBillingCycle: mapPostTrialBillingCycle(
      subscription.postTrialBillingCycle,
    ),
  };
}

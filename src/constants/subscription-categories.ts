export const SUBSCRIPTION_CATEGORIES = [
  { value: "entertainment", label: "Entertainment" },
  { value: "financial_utilities", label: "Financial & Utilities" },
  { value: "food_drinks", label: "Food & Drinks" },
  { value: "gaming", label: "Gaming" },
  { value: "cloud_storage", label: "Cloud Storage" },
  { value: "mobile_internet", label: "Mobile and Internet" },
  { value: "software_productivity", label: "Software & Productivity" },
  { value: "shopping_memberships", label: "Shopping & Memberships" },
  { value: "pets", label: "Pets" },
  { value: "health_fitness", label: "Health & Fitness" },
  { value: "news_magazines", label: "News & Magazines" },
  { value: "education", label: "Education" },
  { value: "other", label: "Other" },
] as const;

export type SubscriptionCategory =
  (typeof SUBSCRIPTION_CATEGORIES)[number]["value"];

export const SUBSCRIPTION_CATEGORY_VALUES = SUBSCRIPTION_CATEGORIES.map(
  (category) => category.value,
) as [SubscriptionCategory, ...SubscriptionCategory[]];

export function isSubscriptionCategory(
  value: string,
): value is SubscriptionCategory {
  return SUBSCRIPTION_CATEGORIES.some((category) => category.value === value);
}

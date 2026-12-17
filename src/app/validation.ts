import { z } from "zod";

import { SUBSCRIPTION_CATEGORY_VALUES } from "@/constants/subscription-categories";
import { BillingCycle } from "@/generated/prisma/enums";

export const createSubscriptionSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required."),

    price: z
      .number()
      .finite("Price must be a valid number.")
      .nonnegative("Price cannot be negative."),

    billingCycle: z.enum(BillingCycle),

    nextBillingDate: z.date({
      error: "Next billing date must be a valid date.",
    }),

    category: z.enum(SUBSCRIPTION_CATEGORY_VALUES, {
      error: "Please select a valid category.",
    }),

    postTrialPrice: z.number().nonnegative().optional(),

    postTrialBillingCycle: z
      .enum([BillingCycle.monthly, BillingCycle.yearly])
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.billingCycle === BillingCycle.trial) {
      if (data.postTrialPrice === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["postTrialPrice"],
          message: "Please enter the expected price after the trial.",
        });
      }

      if (data.postTrialBillingCycle === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["postTrialBillingCycle"],
          message: "Please select the billing frequency after the trial.",
        });
      }
    }
  });

export const updateSubscriptionSchema = createSubscriptionSchema;

import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { createSubscriptionSchema } from "@/app/validation";
import { getCurrentSession } from "@/lib/auth-session";
import {
  createSubscriptionRecord,
  getSubscriptions,
} from "@/lib/subscriptions";

export async function GET(request: Request) {
  try {
    const session = await getCurrentSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");
    const search = searchParams.get("search") ?? "";

    if (status !== null && !["all", "active", "expiring"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status. Use all, active, or expiring." },
        { status: 400 },
      );
    }

    const subscriptions = await getSubscriptions({
      status: status === "active" || status === "expiring" ? status : "all",
      search,
      userId,
    });

    return NextResponse.json(subscriptions);
  } catch (error) {
    console.error("[GET /api/subscriptions]", error);

    return NextResponse.json(
      { error: "Unable to fetch subscriptions." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getCurrentSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const body = await request.json();

    const result = createSubscriptionSchema.safeParse({
      ...body,
      price: Number(body.price),
      nextBillingDate:
        typeof body.nextBillingDate === "string"
          ? new Date(body.nextBillingDate)
          : body.nextBillingDate,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          error:
            result.error.issues[0]?.message ?? "Invalid subscription data.",
        },
        { status: 400 },
      );
    }

    const subscription = await createSubscriptionRecord(
      {
        ...result.data,
        postTrialPrice: result.data.postTrialPrice ?? null,
        postTrialBillingCycle: result.data.postTrialBillingCycle ?? null,
      },
      userId,
    );

    revalidateTag("subscriptions", "max");

    return NextResponse.json(subscription, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON body." },
        { status: 400 },
      );
    }

    console.error("[POST /api/subscriptions]", error);

    return NextResponse.json(
      { error: "Unable to create subscription." },
      { status: 500 },
    );
  }
}

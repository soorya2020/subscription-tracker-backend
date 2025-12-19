import { serve } from "@upstash/workflow/express";
import Subscription from "../models/subscription.models.js";
import dayjs from "dayjs";
import { sendReminderEmail } from "../utils/send-email.js";

const REMINDERS = [7, 5, 2, 1];

export const sendReminder = serve(async (context) => {
  const { subscriptionId } = context.requestPayload;
  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription || subscription.status !== "active") return;

  const renewalData = dayjs(subscription.renewalDate);

  if (renewalData.isBefore(dayjs())) {
    console.log(
      `Renewal date has been passed for subscription ${subscriptionId}.Stopping workflow`
    );
    return;
  }

  for (const dayBefore of REMINDERS) {
    const reminderDate = renewalData.subtract(dayBefore, "day");

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `Sleeping until Reminder ${dayBefore} days before${reminderDate}`,
        reminderDate
      );
    }

    if (reminderDate.isSame(dayjs(), "day")) {
      //:TODO
      //FIND OUT HOW THIS WORKS
      await triggerReminder(
        context,
        `${dayBefore} days before reminder`,
        subscription
      );
    }
  }
});

const sleepUntilReminder = async (context, label, date) => {
  console.log(label);
  await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label, subscription) => {
  return await context.run(label, async () => {
    console.log(`Triggering ${label} reminder`);
    await sendReminderEmail({
      to: subscription?.user?.email,
      type: label,
      subscription,
    });
  });
};

const fetchSubscription = async (context, subscriptionId) => {
  return context.run("get subscription", () =>
    getSubscriptionById(subscriptionId)
  );
};

const getSubscriptionById = async (subscriptionId) => {
  return Subscription.findById(subscriptionId).populate("user", "name email");
};

// const fetchSubscription = async (context, subscriptionId) => {
//   return await context.run("get subscription", async() => {
//     return Subscription.findById(subscriptionId).populate("user", "name emial");
//   });
// };

import Subscription from "../models/subscription.models.js";
import { Client } from "@upstash/workflow";
import { QSTASH_TOKEN, SERVER_URL } from "../config/env.js";

const client = new Client({ token: QSTASH_TOKEN });

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });
    const { workflowRunId, ...data } = await client.trigger({
      url: `${SERVER_URL}/api/v1/workflow/subscription/reminder`,
      body: {
        subscriptionId: subscription.id,
      },
      headers: {
        "content-type": "application/json",
      },
      retries: 0,
    });
   

    res.status(201).json({ success: true, data: subscription, workflowRunId });
  } catch (error) {
    next(error);
  }
};

export const getUserSubscriptions = async (req, res, next) => {
  try {
    console.log(req.user._id, req.params.id);

    if (req.user._id.equals(req.params.id)) {
      const error = new Error(" You are not the owner of this account");
      error.statusCode = 401;
      throw error;
    }
    const subscriptions = await Subscription.find({ userId: req.params._id });
    res.status(200).json({ success: true, data: subscriptions });
  } catch (error) {
    next(error);
  }
};

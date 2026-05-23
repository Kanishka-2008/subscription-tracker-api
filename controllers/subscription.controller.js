import Subscription from "../models/subscription.model.js";

export const createSubscription = async (req, res) => {
  try {
    const { name, price, frequency, renewalDate } =
      req.body;

    const subscription = await Subscription.create({
      name,
      price,
      frequency,
      renewalDate,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Subscription created successfully",
      subscription,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({
      user: req.user.id,
    });

    res.status(200).json({
      subscriptions,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const updateSubscription = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedSubscription =
      await Subscription.findOneAndUpdate(
        {
            _id: id,
            user: req.user.id,
        },
        req.body,
        {
          new: true,
        }
      );

    // check if subscription exists
    if (!updatedSubscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.status(200).json({
      message: "Subscription updated successfully",
      subscription: updatedSubscription,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const deleteSubscription = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSubscription =
      await Subscription.findOneAndDelete({
        _id: id,
        user: req.user.id,
      });

    if (!deletedSubscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.status(200).json({
      message: "Subscription deleted successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
export const getSubscriptionById = async (req, res) => {
  try {
    const { id } = req.params;

    const subscription =
  await Subscription.findOne({
    _id: id,
    user: req.user.id,
  }); 

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.status(200).json({
      subscription,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
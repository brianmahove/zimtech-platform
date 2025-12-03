const router = require("express").Router();
const stripe = require("stripe")(process.env.STRIPE_SECRET);

router.post("/checkout", async (req, res) => {
  const { amount, currency, email } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: currency || "usd",
    receipt_email: email,
  });
  res.json({ clientSecret: paymentIntent.client_secret });
});

module.exports = router;
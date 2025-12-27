require("dotenv").config();
const express = require("express");
const path = require("path");
const Stripe = require("stripe");

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.post("/create-checkout-session", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID,
        quantity: 1,
      },
    ],
    success_url: `${process.env.BASE_URL}/result.html`,
    cancel_url: `${process.env.BASE_URL}/boundary.html`,
  });

  res.redirect(303, session.url);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Signal running on port ${PORT}`);
});

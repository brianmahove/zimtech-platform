import { api } from "../services/api";
const makePayment = async () => {
  const { data } = await api.post("/payments/checkout", { amount: 20, email: "zuser@gmail.com" });
  // Use Stripe.js to confirm payment with data.clientSecret
};
const Stripe = require('stripe');
const User = require('../models/User');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// 🔹 Create Checkout Session (Frontend calls this to pay)
async function createCheckoutSession(req, res) {
  try {
    const { priceId } = req.body; // Stripe Price ID (from dashboard)
    const userId = req.user._id; // Logged-in user from authMiddleware

    // Fetch user to attach Stripe customer if not exists
    const user = await User.findById(userId);
    let customerId = user.subscription?.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
      });
      customerId = customer.id;
      user.subscription = { ...user.subscription, stripeCustomerId: customerId };
      await user.save();
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.FRONTEND_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/subscription/cancel`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Stripe Checkout Error:', err);
    res.status(500).json({ message: 'Failed to create checkout session' });
  }
}

// 🔹 Stripe Webhook (Stripe calls this for subscription events)
async function handleWebhook(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.rawBody || req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  const subscriptionId = event.data.object?.id;

  switch (event.type) {
    case 'checkout.session.completed':
      console.log('✅ Checkout session completed');
      break;

    case 'invoice.payment_succeeded':
      console.log('💰 Invoice paid, subscription active');
      const customerId = event.data.object.customer;
      const user = await User.findOne({ 'subscription.stripeCustomerId': customerId });
      if (user) {
        user.subscription.validTill = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // example: +30 days
        await user.save();
      }
      break;

    case 'customer.subscription.deleted':
      console.log('❌ Subscription cancelled');
      const canceledUser = await User.findOne({ 'subscription.stripeCustomerId': event.data.object.customer });
      if (canceledUser) {
        canceledUser.subscription.plan = 'free';
        canceledUser.subscription.validTill = null;
        await canceledUser.save();
      }
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
}

module.exports = {
  createCheckoutSession,
  handleWebhook,
};

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    phone: String,
    city: String,
    resumeText: String,
    skills: [String]
  },
  subscription: {
    plan: { type: String, default: 'free' },
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    validTill: Date
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

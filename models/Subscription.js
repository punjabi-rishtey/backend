const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fullName: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  screenshotUrl: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
  },
  membershipDurationMonths: {
    type: Number,
    default: null,
  },
  planName: {
    type: String,
    default: "",
  },
  planPrice: {
    type: Number,
    default: null,
  },
  reviewStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
  },
  source: {
    type: String,
    enum: ["user_payment", "admin_manual", "legacy"],
    default: null,
  },
  couponCode: {
    type: String,
    default: null,
  },
  discountAmount: {
    type: Number,
    default: 0,
  },
  isLifetime: {
    type: Boolean,
    default: false,
  },
});

// Pre-save hook: Automatically set expiresAt to one year after the payment date.
// subscriptionSchema.pre("save", function (next) {
//   if (!this.expiresAt) {
//     this.expiresAt = new Date(
//       this.createdAt.getTime() + 365 * 24 * 60 * 60 * 1000
//     );
//   }
//   next();
// });

module.exports = mongoose.model("Subscription", subscriptionSchema);

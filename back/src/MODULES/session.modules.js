const mongoose = require("mongoose");

const sessionSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      def: "user",
      required: true,
    },
    refreshTokenHash: {
      type: String,
      required: [true, "refresh Token Hash is required"],
    },
    ip: {
      type: String,
      required: [true, "Ip adderss is required"],
    },
    userAgent: {
      type: String,
      required: [true, "user agent is required"],
    },
    revoked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const sessionModule = mongoose.model("session", sessionSchema);

module.exports = sessionModule;

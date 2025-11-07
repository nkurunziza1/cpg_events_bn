import mongoose from "mongoose";

const EventRegistrationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    firstName: {
      type: String,
      required: true
    },
    lastName: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String
    },
    additionalInfo: {
      type: String
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("EventRegistration", EventRegistrationSchema);

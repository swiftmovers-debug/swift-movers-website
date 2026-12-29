import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: 120
    },
    phone: {
      type: String,
      required: [true, "Phone or WhatsApp number is required"],
      trim: true,
      maxlength: 15,
      validate: {
        validator: (v) => typeof v === "string" && /^254[71]\d{8}$/.test(v),
        message: "Please enter a valid Kenyan mobile number (e.g. 0115013660 or +254115013660)."
      }
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
      default: ""
    },
    serviceType: {
      type: String,
      enum: ["relocation", "cleaning", "fumigation", "relocation_and_cleaning", "full_package"],
      default: "relocation"
    },
    moveCategory: {
      type: String,
      enum: ["local_naivasha", "cross_country", "commercial_office", "packing_only", "other"],
      default: "local_naivasha"
    },
    propertySize: {
      type: String,
      trim: true,
      maxlength: 80,
      default: ""
    },
    pickupLocation: {
      type: String,
      required: [true, "Pickup location is required"],
      trim: true,
      maxlength: 180
    },
    pickupFloor: {
      type: String,
      trim: true,
      maxlength: 60,
      default: ""
    },
    dropoffLocation: {
      type: String,
      trim: true,
      maxlength: 180,
      default: ""
    },
    dropoffFloor: {
      type: String,
      trim: true,
      maxlength: 60,
      default: ""
    },
    preferredDate: {
      type: Date,
      default: null
    },
    selectedItems: {
      type: [String],
      default: []
    },
    bedCount: {
      type: String,
      trim: true,
      maxlength: 20,
      default: ""
    },
    tvSize: {
      type: String,
      trim: true,
      maxlength: 40,
      default: ""
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1500,
      default: ""
    },
    status: {
      type: String,
      enum: ["new", "contacted", "quoted", "converted", "archived"],
      default: "new"
    },
    sourcePage: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "/"
    },
    submittedFromIp: {
      type: String,
      trim: true,
      maxlength: 80,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

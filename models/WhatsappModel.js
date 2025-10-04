const mongoose = require("mongoose");
const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");

dayjs.extend(utc);
dayjs.extend(timezone);

const whatsappSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

// Use dayjs to format createdAt/updatedAt in IST
whatsappSchema.methods.toJSON = function () {
  const obj = this.toObject();

  if (obj.createdAt) {
    obj.createdAt = dayjs(obj.createdAt)
      .tz("Asia/Kolkata")
      .format("DD-MM-YYYY, hh:mm:ss A");
  }

  if (obj.updatedAt) {
    obj.updatedAt = dayjs(obj.updatedAt)
      .tz("Asia/Kolkata")
      .format("DD-MM-YYYY, hh:mm:ss A");
  }

  return obj;
};

module.exports = mongoose.model("Whatsapp", whatsappSchema);

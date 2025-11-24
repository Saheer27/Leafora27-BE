import mongoose, { Schema, Document } from "mongoose";

interface IBooking extends Document {
  fullName: string;
  email: string;
  contact: string;
  checkInDate: Date;
  checkOutDate: Date;
  personCount: number;
  roomCount: number;
  roomType: string;
}

const BookingSchema: Schema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    checkInDate: { type: Date, required: true },
    checkOutDate: { type: Date, required: true },
    personCount: { type: Number, required: true, min: 1 },
    roomCount: { type: Number, required: true, min: 1 },
    roomType: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IBooking>("Booking", BookingSchema);

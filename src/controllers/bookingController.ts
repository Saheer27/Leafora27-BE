import { Request, Response } from "express";
import Booking from "../models/booking";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ success: true, message: "Booking saved!", booking });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to save booking" });
  }
};

export const getBookings = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.find();
    res.status(200).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch bookings" });
  }
};

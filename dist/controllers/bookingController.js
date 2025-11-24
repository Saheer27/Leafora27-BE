"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBookings = exports.createBooking = void 0;
const booking_1 = __importDefault(require("../models/booking"));
const createBooking = async (req, res) => {
    try {
        const booking = new booking_1.default(req.body);
        await booking.save();
        res.status(201).json({ success: true, message: "Booking saved!", booking });
    }
    catch (err) {
        res.status(500).json({ success: false, error: "Failed to save booking" });
    }
};
exports.createBooking = createBooking;
const getBookings = async (req, res) => {
    try {
        const booking = await booking_1.default.find();
        res.status(200).json({ success: true, booking });
    }
    catch (err) {
        res.status(500).json({ success: false, error: "Failed to fetch bookings" });
    }
};
exports.getBookings = getBookings;
//# sourceMappingURL=bookingController.js.map
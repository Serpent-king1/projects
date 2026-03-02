import { Request, Response } from "express";
import User from "../model/User.js";
import Booking from "../model/Booking.js";


export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find({}).select('-password');
        res.json({ success: true, users });
    } catch (error:any) {
        console.error("Error fetching users:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}

export const getAllBookings = async (req: Request, res: Response) => {
    try {
        const bookings = await Booking.find({}).populate('provider', 'name phone').populate('user', 'name phone');
        res.json({ success: true, bookings });
    } catch (error:any) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}
import express from "express";
import {protect} from "../middleware/auth.js";
import {getAllUsers, getAllBookings} from "../controller/adminController.ts";


const adminRouter = express.Router();

adminRouter.get('/users', getAllUsers);
adminRouter.get('/bookings', getAllBookings);

export default adminRouter;
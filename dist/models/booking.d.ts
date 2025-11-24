import mongoose, { Document } from "mongoose";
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
declare const _default: mongoose.Model<IBooking, {}, {}, {}, mongoose.Document<unknown, {}, IBooking, {}, mongoose.DefaultSchemaOptions> & IBooking & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any, IBooking>;
export default _default;
//# sourceMappingURL=booking.d.ts.map
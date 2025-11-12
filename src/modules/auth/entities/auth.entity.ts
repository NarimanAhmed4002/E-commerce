import { Types } from "mongoose";

export class Customer {
    readonly _id: Types.ObjectId;
    userName: string;
    email: string;
    password: string;
    phone: string;
    dob: Date;
    otp:string;
    otpExpiry:Date;
    isVerified: boolean;
}

export const generateOTP = () => {
    return Math.ceil(100000 + Math.random() * 900000)as unknown as string;
}
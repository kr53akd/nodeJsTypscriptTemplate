import redisClient from "./redis";
import crypto from "crypto";

//To Generate 6 digit OTP
export const generateOTP = async()=>{
    return crypto.randomInt(100000, 1000000).toString();
}

export const saveOTP = async (phone: string, otp: string) => {
  await redisClient.set(`otp:${phone}`, otp, {
    EX: 300, // expire in 5 min the generated OTP
  });
};

export const verifyOTP = async (phone: string, otp: string) => {
  const savedOtp = await redisClient.get(`otp:${phone}`);
  return savedOtp === otp;
};
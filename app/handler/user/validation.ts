import joi from "joi";

export const createUserValidation = joi.object({
    mobile: joi.string().required().min(10).max(11).messages({
        "any.required":"Please enter mobile number",
        "string.empty":"Please enter mobile number",
        "string.min":"Please enter a valid mobile number",
        "string.max":"Please enter a valid mobile number"
    }),
    passcode: joi.string().min(6).max(6).messages({
        // "any.required":"Please enter passcode",
        "string.empty":"Please enter passcode",
        "string.min": "Passcode must contain 6 character only",
        "string.max": "Passcode must contain 6 character only"
    }),
    name: joi.string(),
    email: joi.string().email().messages({
        "string.email": "Please enter a valid email"
    }),
    userType: joi.number(),
    otp: joi.string()
})
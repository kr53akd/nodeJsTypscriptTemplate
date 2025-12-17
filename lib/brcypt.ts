import bcrypt from "bcrypt";

export const hashPassword = async(value: string)=>{
    const hashedPassword = await bcrypt.hash(value, 10);
    return hashedPassword;
};

export const verifyPassword = async(enteredPasswrod:string, storedPassword:string)=>{
    const checkPassword = await bcrypt.compare(enteredPasswrod, storedPassword);
    return checkPassword
}
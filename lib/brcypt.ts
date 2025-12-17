import bcrypt from "bcrypt";

export const hashPassword = async(value: string)=>{
    const hashedPassword = await bcrypt.hash(value, 10);
    return hashedPassword;
};

export const verifyPassword = async(enteredPassword:string, storedPassword:string)=>{
    const checkPassword = await bcrypt.compare(enteredPassword, storedPassword);
    return checkPassword
}
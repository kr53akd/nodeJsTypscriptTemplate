import type { Request, Response } from "express";
import { prisma } from "../../../lib/prisma";
import { createUserValidation } from "./validation";
import { generateOTP, saveOTP, verifyOTP } from "../../../lib/otp";

export async function createHandler(req:Request, res:Response){
    try{
       const {body} = req;
       let generatedOTP: string | undefined = undefined;
       const isValid = createUserValidation.validate(body);
       const isUserExist = await prisma.user.findFirst({
        where:{
            mobile: body?.mobile
        }
       });

       if(isUserExist){
        return res.status(409).json({message:"User already exist", status:409});
       }
       if(isValid?.error){
        return res.status(400).json({
            message:isValid.error.details[0]?.message,
            status:400
        })
       }
       if(!body.otp){
        generatedOTP = await generateOTP();
        await saveOTP(body?.phone, generatedOTP);
        return res.status(201).json({
            message:"OTP is sent to the mobile number",
            otp: generatedOTP,
            status: 201
        });
       }

       if(body.otp){
        const verified = await verifyOTP(body?.phone, body?.otp);
        if(!verified){
            return res.status(400).json({
                message:"Please enter correct OTP of 6 digit",
                status:400
            })
        }
        delete body.otp;
        const createUser = await prisma.user.create({data:body});
        if(createUser){
            return res.status(201).json({
                message:"User is created successfully",
                status:201
            })
        }
       }
    }catch(error){
        console.error(`Error while creating User error is: ${error}`);
        return res.status(500).json({message:"Internal Server Error!", status:500});
    }
}

export async function readHandler(req:Request, res:Response){
    try{
        const user = await prisma.user.findMany();
        return res.status(200).json({
            message:"list of user fetched successfully", 
            status:200,
            data: user
        });
    }catch(error){
        console.error(`Error while creating User error is: ${error}`);
        return res.status(500).json({message:"Internal Server Error!", status:500});
    }
}

export async function readSingle(req:Request, res:Response){
    try{
        const {id} = req?.params;
        if(id){
        const userInfo = await prisma.user.findUnique({
          where: {
            id: Number(id),
          },
          select: {
            id: true,
            mobile: true,
            passcode: false,
            name: true,
            email: true,
            userType: true,
            isActive: true,
            updatedAt: true,
            createdAt: true,
          },
        });
        if(userInfo){
            return res.status(200).json({message:"User details fetched successfully", data:userInfo, status:200});
        }else{
            return res.status(422).json({message:"User doesn't exist", status:422});
        }
        }else{
            return res.status(204).json({message:"user doesn't exist", status:204});
        }
    }catch(error){
        console.log(`Error while fetching the single user information error is ${error}`);
        return res.status(500).json({message:"Internal server error!", status:500})
    }
}

export async function updateSingle(req:Request, res: Response){
    try{
        const {id} = req.params;
        const {body} = req;
        const userExist = await prisma.user.findUnique({
            where:{
                id: Number(id)
            }
        });

        if(!userExist){
            return res.status(204)
        }
        if(body){
        const updateUser = await prisma.user.update({
            where:{id:Number(id)},
            data: body
        });

        if(updateUser){
            return res.status(202).json({message:"User detials updated successfully", status: 202})
        }
    }else{
        return res.status(304).json({message:"User detials updated successfully", status: 304})
    }
    }catch(error){
        console.log(`Error while updating user ${error}`);
        return res.status(500).json({
            message:"Something went wrong!",
            status:500
        })
    }
}
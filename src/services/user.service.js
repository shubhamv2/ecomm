import { getAllUsersRepository, createUserRepository, deleteUserRepository, getUserByEmailRepository, getUserByIdRepository } from "../repositories/user.repository";
import { AppError } from "../utils/AppError";


export const getAllUsersService = async () =>{
    return await getAllUsersRepository();      
}

export const getUserByIdService = async(id) =>{
    const user = await getUserByIdRepository(id)
    if(!user){
        throw new AppError("User not found!", 404)
    }
    return user;
}

export const createUserService = (data) =>{
    const existingUser = await getUserByEmailRepository(data.email);
    if(existingUser){
        throw new AppError("User already exists with this email id", 400);
    }
}
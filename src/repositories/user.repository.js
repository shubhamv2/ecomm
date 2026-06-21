import { pool } from "../config/db";

export const getAllUsersRepository = async() =>{
    const result = await pool.query(
        `SELECT * FROM users ORDER BY id`
    );
    return result.rows;
};


export const getUserByIdRepository = async(id) =>{
    const result = await pool.query(
        `SELECT * FROM users WHERE id = $1`,[id]
    );
    return result.rows[0];
}

export const createUserRepository = async({name,email,password})=>{
    const result = await pool.query(
        `INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING*`,[name,email,password]
    );
    return result.rows[0];
} 

export const deleteUserRepository = async(id) =>{
    const result = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING*`,[id]
    );
    return result.rows[0];
}

export const getUserByEmailRepository = async(email) =>{
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,[email]
    );
    return result.rows[0];    
}
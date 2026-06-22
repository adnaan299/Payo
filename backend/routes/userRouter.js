import express from "express"
import * as z from "zod";
import { User, Account } from "../db.js";
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from "../config.js";
import authMiddlware from "../middlewares/authMiddleware.js";
const router = express.Router()



const signupSchema = z.object({
    username :  z.string(),
    firstname: z.string(),
    lastname: z.string(),
    password: z.string().min(8)
})

const signinSchema = z.object({
    username: z.string(),
    password: z.string()
})

const updateUserSchema = z.object({
    password: z.string().optional(),
    firstname: z.string().optional(),
    lastname: z.string().optional()
})

router.post('/signup', async(req, res) => {
    const body = req.body
    const {success} = signupSchema.safeParse(body)

    if(!success){
        res.json({
            message: "Email already taken/ Incorrect inputs"
        })
        return;
    }

    const userExist =await User.findOne({
        username: body.username
    })

    if(userExist){
        res.json({
            message: "User with this username already exists",
        })
        return;
    }

    const user = await User.create({
        username: body.username,
        firstname: body.firstname,
        lastname: body.lastname,
        password: body.password
    })

    await Account.create({
        userId: user._id,
        balance: Math.floor(Math.random()*10000)+1
    })

    const token = jwt.sign({id: user._id}, `${JWT_SECRET}`)
     res.json({
            message: "Signed Up",
            id:user._id,
            token: token
        })




})

router.post('/signin', async(req, res)=>{
    const body = req.body
    const {success,data} = signinSchema.safeParse(body)

    if(!success){
        return res.json({
            message: "Incorrect inputs"
        })
    }

    const userExist = await User.findOne({
        username: data.username
    })

    if(!userExist){
        res.json({message: "User with this username does not exist"})
        return;
    }


    if(userExist.username === data.username && userExist.password === data.password){
        const token = jwt.sign({id: userExist._id}, `${JWT_SECRET}`)
        return res.json({
            message: "Signed In",
            token: token
        })
    }else{
        res.json({
            message: "invalid password"
        })
    }
})

router.put("/", authMiddlware ,async(req, res)=> {
    const body = req.body
    const {success, data} = updateUserSchema.safeParse(body)
    const userId = req.userId

    if(!success){
        res.status(403).json({
            message: "Invalid input"
        })
        return;
    }

    try{
    //     const response = await User.updateOne(
    //     {
    //     _id: userId
    //     },
    //     {
    //         $set:{
    //             firstname: data.firstname,
    //             lastname: data.lastname,
    //             password: data.password
    //         }
    //     }
    // )

    const response = await User.updateOne(
        {_id: userId},
        {
            $set: req.body
        }
    )
        console.log(response)
        res.status(200).json({
            message: "updated Successfully"
        })
    }catch(e){
        res.status(403).json({
            message: "inside catch block"
        })
    }

})

router.get("/bulk", authMiddlware, async(req, res) => {
    const filter = req.query.filter || '';

    try{
        const users = await User.find({
            $or:[
                { firstname:{ $regex: filter , $options:"i"}},
                { lastname:{ $regex : filter , $options:"i"}
            }]
        })

        res.json({
            users: users.map(u => ({
                firstname: u.firstname,
                lastname: u.lastname,
                id : u._id
            
            }))
        })
    }
    catch(e){
        res.status(403).json({
            message: e
        })
    }
})

export default router

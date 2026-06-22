import express from "express"
import authMiddlware from "../middlewares/authMiddleware.js"
import { User, Account } from "../db.js"
import * as z from "zod"
import mongoose from "mongoose"

const router = express.Router()

const transferSchema = z.object({
    to : z.string(),
    amount : z.number().min(1)
})

router.get('/balance', authMiddlware, async(req, res) => {
    const userId = req.userId;

   try{
    const account = await Account.findOne({
        userId: userId
    })

    res.json({
        balance: account.balance
    })

   }catch(e){
    res.status(403).json({
        message: "Error while fetching balance"
    })
   }
})

// used transaction feature of mongoDb
router.post('/transfer', authMiddlware, async(req, res)=> {
    const session = await mongoose.startSession()
    await session.startTransaction();


    const{success, data} = transferSchema.safeParse(req.body)
    const userId = req.userId;

    if(!success){
        await session.abortTransaction()
        return res.status(403).json({
            message: "Invalid input"
        })
    }

    const payerAccount = await Account.findOne({
        userId: userId
    }).session(session)

    const userBalance = payerAccount.balance

    if(userBalance < data.amount){
        await session.abortTransaction()
        return res.status(400).json({
            message: "Insufficient Balance"
        })
    }

    const payeeAccount = await Account.findOne({
        userId : data.to
    }).session(session)

    if(!payeeAccount){
        await session.abortTransaction()
        return res.status(400).json({
            message: "Invalid Account"
        })
    }

    await Account.updateOne({userId: userId}, {$inc: {balance: -data.amount}}).session(session)
    await Account.updateOne({userId: data.to}, {$inc: {balance: data.amount}}).session(session)



    await session.commitTransaction()
    res.status(200).json({
        message: "Transfer Successful"
    })

})


// async function transferCheck(req){

//     const session = await mongoose.startSession()
//     await session.startTransaction();


//     const{success, data} = transferSchema.safeParse(req.body)
//     const userId = req.userId;

//     if(!success){
//         await session.abortTransaction()
//         // return res.status(403).json({
//         //     message: "Invalid input"
//         // })
//     }

//     const payerAccount = await Account.findOne({
//         userId: userId
//     }).session(session)

//     const userBalance = payerAccount.balance

//     if(userBalance < data.amount){
//         await session.abortTransaction()
//         // return res.status(400).json({
//         //     message: "Insufficient Balance"
//         // })
//     }

//     const payeeAccount = await Account.findOne({
//         userId : data.to
//     }).session(session)

//     if(!payeeAccount){
//         await session.abortTransaction()
//         // return res.status(400).json({
//             // message: "Invalid Account"
//         // })
//     }

//     await Account.updateOne({userId: userId}, {$inc: {balance: -data.amount}}).session(session)
//     await Account.updateOne({userId: data.to}, {$inc: {balance: data.amount}}).session(session)



//     await session.commitTransaction()
//     // res.status(200).json({
//     //     message: "Transfer Successful"
//     // })

// }

// transferCheck({
//     userId: "6a34d4885b2bf7b1d73131ef",
//     body: {
//         to: "6a34d4885b2bf7b1d73131ef",
//         amount: 100
//     }
// })

// transferCheck({
//     userId: "6a34d4885b2bf7b1d73131ef",
//     body: {
//         to: "6a34d4885b2bf7b1d73131ef",
//         amount: 100
//     }
// })
export default router
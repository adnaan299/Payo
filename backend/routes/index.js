import express from 'express'
import userRouter from './userRouter.js'
import accountRouter from './accountRouter.js'

const router = express.Router();


router.use("/user", userRouter)
router.use("/account", accountRouter)

export default router



















// here the condition was that all the request has /api/v1 comes to this router to organize the routing structure
// thats why we created a router exported it and used it in out main index.js
//ex /api/v1/users
//. /api/v1/transactions
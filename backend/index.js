import express from 'express'
import cors from 'cors'
import mainRouter from './routes/index.js'


const app = express()
const PORT = 3000;

app.use(cors()) 
app.use(express.json())


app.use('/api/v1', mainRouter)
app.use('/api/v1', mainRouter)
// all the request coming here goes to router he will handle things
//app.use is used for middlewares and also to routes a request that 
// starts with certain substring over to another router

// /api/v1/user/signup
// /api/v1/user/signin
// /api/v1/user/changepassword

app.listen(PORT,()=> {
    console.log(`Server has started on ${PORT}`)
})





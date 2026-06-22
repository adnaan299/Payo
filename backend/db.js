import mongoose from 'mongoose'
import { DB_URL } from './config.js'

await mongoose.connect(DB_URL)
    .then(() => console.log("Connected"))

// const userSchema = mongoose.Schema({
//     // id is created by mongoose itself so we dont give that
//     username : String,
//     firstName : String,
//     lastName :String,
//     password : String
// })

// const User = mongoose.model("User", userSchema)

// module.exports = {
//     User
// }

// schema with constraints - always better to have
const userSchema = mongoose.Schema({
    username : {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 20,
        lowercase: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    firstname: {
        type: String,
        required: true,
        maxlength: 30,
        trim: true
    },
    lastname: {
        type: String,
        required: true,
        maxlength: 30,
        trim: true
    }
})

const User = mongoose.model("User", userSchema)

const accountSchema = mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: User,
        required: true
    },
    balance:{
        type: Number,
        required: true
    }
})


const Account = mongoose.model("Account", accountSchema)

export{
    User,
    Account
}







import { useState } from "react"
import { Heading } from "../components/Heading"
import { SubHeading } from "../components/SubHeading"
import { InputBox } from "../components/InputBox"
import { Button } from "../components/Button"
import { BottomWarning } from "../components/BottomWarning"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export function Signin(){
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    return <div>
        
        <Heading label={"Sign In"}/>
        <SubHeading label={"Enter your username & password to sign in"}/>
        <InputBox label={"Username"} placeholder={"Enter your username"} onChange={(e) => {setUsername(e.target.value)}}/>
        <InputBox label={"Password"} placeholder={"Enter your password"} onChange={(e) => {setPassword(e.target.value)}}/>
        <Button label={"Sign In"} onClick={async() => {
            const response = await axios.post("http://localhost:3000/api/v1/user/signin",{
                username,
                password
            })
            localStorage.setItem('authorization', "Bearer "+ response.data.token)
            navigate('/dashboard')
        }}/>
        <BottomWarning label={"Dont have an account?"} buttonText={"Sign Up"} to={"/signup"}/>
    </div>
}
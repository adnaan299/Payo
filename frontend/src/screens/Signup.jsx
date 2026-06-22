import { Button } from "../components/Button.jsx"
import { InputBox } from "../components/InputBox.jsx"
import { Heading } from "../components/Heading.jsx"
import { SubHeading } from "../components/SubHeading.jsx"
import { BottomWarning } from "../components/BottomWarning.jsx"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export  function Signup(){
    const [username, setUsername] = useState('')
    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    return <div>
        <Heading label={"Signup"} />
        <SubHeading label={"Enter your information to create account"} />
        <InputBox label={"Username"} placeholder={"Enter your username"} onChange={(e) => {setUsername(e.target.value)}} />
        <InputBox label={"First Name"} placeholder={"Enter your first name"} onChange={(e) => {setFirstname(e.target.value)}} />
        <InputBox label={"Last Name"} placeholder={"Enter your last name"} onChange={(e) => setLastname(e.target.value)} />
        <InputBox label={"Password"} placeholder={"Enter your password"} onChange={(e) => setPassword(e.target.value) } />
        <Button label={"Sign up"} onClick={async() => {
            const response = await axios.post("http://localhost:3000/api/v1/user/signup",{
                username,
                firstname,
                lastname,
                password
            })
            localStorage.setItem('authorization', "Bearer "+ response.data.token)
            // localStorage.setItem("token",'Bearer '+ response.data.token)
            navigate('/dashboard')
        }} />
        <BottomWarning label={"Already have an account?"} buttonText={"SignIn"} to={'/signin'}/>
    </div>
}
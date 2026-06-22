import axios from "axios"
import { useState, useEffect } from "react"
import { InputBox } from "./InputBox"
import { useNavigate } from "react-router-dom"
import { Button } from "./Button.jsx"


export function Users(){

    const [users, setUsers] = useState([])
    const [filterUser, setFilterUser] = useState('')

     useEffect(()=>{
         axios.get("http://localhost:3000/api/v1/user/bulk?filter="+filterUser,{
            headers:{
                "Content-Type":'application/json',
                "Authorization": localStorage.getItem("authorization")
            }
         })
        .then(response => {setUsers(response.data.users)})
    },[filterUser])

    return <div>
        <div>
            Users
        </div>
        <div>
            {/* <input type="text" placeholder="Search users" onChange={(e)=> {setFilterUser(e.target.value)}} />
             */}
             <InputBox label={"Search Users"} placeholder={"Enter name"} onChange={(e) => {setFilterUser(e.target.value)}}/>
        </div>
        <div>
                {users.map(u => <User user={u}/>)}
        </div>
    </div>
}

function User({user}){
    const navigate = useNavigate()

    return <div className="flex justify-between">
        <div className="flex">
            <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
                <div className="flex flex-col justify-center h-full text-xl">
                    {user.firstname[0]}
                </div>
            </div>
            <div className="flex flex-col justify-center h-ful">
                <div>
                    {user.firstname} {user.lastname}
                </div>
            </div>
        </div>

        <div className="flex flex-col justify-center h-ful">
            <Button onClick={(e) => {
                navigate("/send?id=" + user.id + "&name=" + user.firstname);
            }} label={"Send Money"} />
        </div>
    </div>
}


import { useEffect } from "react";
import { Appbar } from "../components/Appbar.jsx";
import { Balance } from "../components/Balance.jsx";
import { Users } from "../components/Users.jsx";
import { useState } from "react";
import axios from "axios";


// import { Users } from "../components/Users.jsx"
export function Dashboard(){
    const [balance, setBalance] = useState('')
    useEffect(()=> {
        const getBalance = async() => {
            const response = await axios.get("http://localhost:3000/api/v1/account/balance",
                {
                    headers:{
                        'Content-Type':'application/json',
                        'Authorization':localStorage.getItem('authorization')
                    }
                }
            )
            setBalance(response.data.balance)
        }
            getBalance()
            
    })
    return <div>
        <Appbar />
        <Balance value={balance}/>
        <Users />
    </div>
}

import {BrowserRouter, Routes, Route} from "react-router-dom"
import {Signin} from "./screens/Signin.jsx"
import {Signup} from './screens/Signup.jsx'
import {Dashboard} from "./screens/Dashboard.jsx"
import {SendMoney} from "./screens/SendMoney.jsx"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/send' element={<SendMoney />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App

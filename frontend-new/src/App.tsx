import './App.css'
import { Container } from './components/Container'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Landing } from './screens/Landing'
import { Signup } from './screens/Signup'
import { Signin } from './screens/Signin'
import { Dashboard } from './screens/Dashboard'
import { SendMoney } from './screens/SendMoney'

function App() {
  return <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/signin' element={<Signin />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/sendmoney' element={<SendMoney />} />
    </Routes>
    </BrowserRouter>
  </div>
}

export default App

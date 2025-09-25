
import Login from "./Login.jsx"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Dashboard from "./Dashboard.jsx"
import Home from "./Home.jsx"
import Signup from "./Signup.jsx"


const App = () => {
  return (
   <BrowserRouter>
   <Routes>
   <Route path="/" element={<Signup />}/>
    <Route path="/home" element={<Home />} />
    <Route path="/register" element={<Signup />}/>
    <Route path="/login" element={<Login />}/>
    <Route path="/dashboard" element={<Dashboard />}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App

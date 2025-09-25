import { useState } from "react"
import {Link} from 'react-router-dom'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Login.css'


const Login = () => {
    const [email,setEmail]=useState()
    const [password,setPassword]=useState()
const navigate =useNavigate()

axios.defaults.withCredentials=true;
    
    const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3001/login',{email,password})
        .then(res=>{
          if(res.data.Status === "Success"){
            if(res.data.role === "admin"){
                navigate('/dashboard')
            }else{
                navigate('/home')
            }
          }
        }).catch(err=> console.log(err))
    }
    
  return (
    <div className="d-flex justify-content-center align-items-center bg-success vh-100">
        <div className=" p-3 rounded w-25 box">
            <h2 className="text-center head">Login</h2>
            <form onSubmit={handleSubmit}>
               
                <div className="mb-3">
                    <label htmlFor="email">
                        <strong>Email</strong>
                    </label>
                    <input type="email"
                    placeholder="Enter Email"
                    autoComplete="off"
                     className="form-control rounded-3"
                      name="email"
                      onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className="mb-3">
                    <label htmlFor="email">
                        <strong>Password</strong>
                    </label>
                    <input type="password"
                    placeholder="Enter Password"
                    autoComplete="off"
                     className="form-control rounded-3"
                      name="password"
                      onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <button type="submit" className="btn btn-primary w-100 rounded-3">Login</button>
            </form>
            <p>Already Have an Account</p>
            <Link to="/register"  className="btn btn-default border w-100 bg-danger rounded-3">Sign Up</Link>
                  </div>
    </div>
  )
}



export default Login

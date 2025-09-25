import { useState } from "react"
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Signup.css'



const Signup = () => {
    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:3001/register', { name, email, password })
            .then(res => {
                navigate('/login')
            }).catch(err => console.log(err))
    }


    return (
        <div className="d-flex justify-content-center align-items-center bg-success vh-100">
            <div className=" p-3 rounded w-25 box">
                <h2 className="text-center fs-50 head">Register</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email">
                            <strong>Name</strong>
                        </label>
                        <input type="text" placeholder="Enter Name" autoComplete="off" name="email" className="form-control rounded-3"
                            onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email">
                            <strong>Email</strong>
                        </label>
                        <input type="email"
                            placeholder="Enter Email"
                            autoComplete="off"
                            className="form-control rounded-3"
                            name="email"
                            onChange={(e) => setEmail(e.target.value)} />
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
                            onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-danger w-100 rounded-3">Register</button>
                </form>
                <p>Already Have an Account</p>
                <Link to="/login" className="btn btn-default border w-100 bg-primary rounded-3">Login</Link>
            </div>
        </div>
    )
}

export default Signup

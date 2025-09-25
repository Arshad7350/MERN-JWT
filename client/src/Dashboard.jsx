import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./Dashboard.css"

const Dashboard = () => {
  const [suc, setSuc] = useState("")
  const navigate = useNavigate()
  axios.defaults.withCredentials = true

  useEffect(() => {
    axios
      .get("http://localhost:3001/dashboard")
      .then((res) => {
        if (res.data === "Success") {
          setSuc("Login Success! Welcome to your Dashboard 🚀")
        } else {
          navigate("/")
        }
      })
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Dashboard</h2>
        <p className="dashboard-text">{suc}</p>
        <p className="dashboard-sub">
          Here you can manage your account, explore features and track your
          activities with ease.
        </p>
        <button className="dashboard-btn">Explore Features</button>
      </div>
    </div>
  )
}

export default Dashboard

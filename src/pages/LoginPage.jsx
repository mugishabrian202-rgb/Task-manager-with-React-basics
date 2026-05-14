import React from 'react'
import '../css/global.css'

import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login } from '../redux/userSlice'

const LoginPage = () => {
    const [username, setUsername] = React.useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogin = () => {
        dispatch(login(username))
        navigate('/home')
    }

    return (
        <div className="container">
            <h2>Login</h2>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}


export default LoginPage;

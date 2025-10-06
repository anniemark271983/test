import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { verifyLogin } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const loginHandler = (e) => {
        e.preventDefault();
        dispatch(verifyLogin({email, password}))
        navigate("/")
        setEmail("")
    }
  return (
    <div className='py-3 border-2 border-amber-50 rounded-2xl px-3 w-1/2 mx-auto mt-auto mb-auto'>
    <form onSubmit={loginHandler} className='flex flex-col w-full justify-center items-center h-96'>
        <input type="email" placeholder='enter email' value={email} onChange={(e) => setEmail(e.target.value)} className='py-3 border-2 border-amber-50 rounded-2xl px-3 mb-5'/>
        <input type="password" placeholder='enter password' value={password} onChange={(e) => setPassword(e.target.value)}  className='py-3 border-2 border-amber-50 rounded-2xl px-3 mb-5'/>
        <button type='submit'>Login</button>
    </form>
    </div>
  )
}

export default Login
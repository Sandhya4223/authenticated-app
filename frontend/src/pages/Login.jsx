import React, { useContext, useState } from 'react'
import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {

    let{serverUrl,userData, setUserData,getUserData}=useContext(dataContext)
    let navigate = useNavigate()
    const [email, setEmail] = useState(null)
    const [password, setPassword] = useState(null)

    const handleLogin = async(e) => {
        e.preventDefault();
        try {
            const data = await axios.post(serverUrl + "/api/login",{
                email,
                password
            },{withCredentials:true})
            await getUserData()
            // setUserData(data.user)

            if(userData){
                navigate("/")
            }
        } catch (error) {
            console.log(error.message);
        }
    }

    return (
        <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
            <div className='w-[90%] max-w-[500px] h-[600px] bg-[#303942] rounded flex flex-col justify-center items-center gap-[20px]'>
                <h1 className='text-white text-[20px] font-semibold text-center'>Login</h1>

                <form action="" className='w-[100%] flex flex-col items-center justify-center gap-[20px]' onSubmit={handleLogin}>

                    <input type="email" placeholder='email' className='w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[5px] py-[10px]' value={email} onChange={(e) => setEmail(e.target.value)}/>

                    <input type="password" placeholder='password' className='w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[5px] py-[10px]' value={password} onChange={(e) => setPassword(e.target.value)}/>

                    <button className='bg-white text-black px-[10px] py-[5px] rounded-lg'>Login</button>

                    <p className='text-white cursor-pointer' onClick={() => navigate("/signup")}>Don't have an account <span className='text-[#58a8d6]'>Sign Up</span></p>
                </form> 
            </div>
        </div>
    )
}

export default Login

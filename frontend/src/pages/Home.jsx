import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext.jsx'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Home() {
    let navigate=useNavigate()
    let {userData, setUserData, serverUrl} = useContext(dataContext)


    if(!userData){
        navigate("/login")
    }

    const handleLogout = async() => {
        try {
            let data = await axios.post(serverUrl + "/api/logout",{},{
                withCredentials:true
            })
            setUserData(null)
        } catch (error) {
            console.log(error);
            
        }
    }
    return (
        <div className='w-full h-screen bg-[#317070] flex flex-col justify-center items-center gap-[20px]'>

            <div className='relative w-[100px] h-[100px] rounded-full bg-white overflow-hidden border-2 border-white'>
                <img src={userData.profileImage} className='w-[100%] h-[100%]' />
            </div>

            <p className='text-white text-[20px]'>Hey, <span className='text-[#7b3997] text-[25px] font-semibold'>{userData.firstName}</span> welocme to ultimate backend course!</p>
            <button className='bg-white text-black px-[10px] py-[5px] rounded-lg' onClick={handleLogout}>Log Out</button>
        </div>
    )
}

export default Home

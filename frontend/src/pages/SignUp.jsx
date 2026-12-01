import React, { useContext, useRef, useState } from 'react'
import profile_image from '../assets/profile_image.jpg'
import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function SignUp() {

    let{serverUrl,userData,setUserData,getUserData}=useContext(dataContext)
    let navigate = useNavigate()
    const [firstName, setFirstName] = useState(null)
    const [lastName, setLastName] = useState(null)
    const [userName, setUserName] = useState(null)
    const [email, setEmail] = useState(null)
    const [password, setPassword] = useState(null)
    const [frontendImage, setFrontendImage] = useState(profile_image)
    const [backendImage, setBackendImage] = useState(null)

    let file =useRef(null)

    const handleSignUp = async(e) => {
        e.preventDefault();
        try {
            let formdata = new FormData()
            formdata.append("firstName",firstName)
            formdata.append("lastName",lastName)
            formdata.append("userName",userName)
            formdata.append("email",email)
            formdata.append("password",password)
            if(backendImage){
                formdata.append("profileImage",backendImage)
            }
            let data = await axios.post(serverUrl + "/api/signup",formdata,{withCredentials:true,
                headers:{"Content-Type":"multipart/form-data"}
            })
            await getUserData()
            // setUserData(data)

            if(userData){
                navigate("/")
            }


        } catch (error) {
            console.log(error.message);
        }
    }

    function handleImage(e){
        let file = e.target.files[0]
        setBackendImage(file)

        let image=URL.createObjectURL(file)
        setFrontendImage(image)
    }


    return (
        <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
            <div className='w-[90%] max-w-[500px] h-[600px] bg-[#303942] rounded flex flex-col justify-center items-center gap-[20px]'>
                <h1 className='text-white text-[20px] font-semibold text-center'>Sign Up</h1>
                <form action="" className='w-[100%] flex flex-col items-center justify-center gap-[20px]' onSubmit={handleSignUp}>

                    <input type="file" hidden ref={file} onChange={handleImage}/>

                    <div className='relative w-[100px] h-[100px] rounded-full bg-white overflow-hidden border-2 border-white'>
                        <img src={frontendImage} className='w-[100%] h-[100%]' />
                        <div className='absolute w-[100%] h-[100%] bg-black top-0 opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white font-bold text-[20px]' onClick={() =>{file.current.click()}}>+</div>
                    </div>


                    <div className='w-[80%] h-[50px] flex justify-center items-center gap-[10px]'>
                        <input type="text" placeholder="first name" className='w-[50%] h-[100%] bg-[white] outline-none border-none rounded-lg px-[5px] py-[10px]' value ={firstName} onChange={(e) => setFirstName(e.target.value)}/>
                        <input type="text" placeholder="last name" className='w-[50%] h-[100%] bg-[white] outline-none border-none rounded-lg px-[5px] py-[10px]' value ={lastName} onChange={(e) => setLastName(e.target.value)}/>
                    </div>
                    
                    <input type="text" placeholder='username' className='w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[5px] py-[10px]' value ={userName} onChange={(e) => setUserName(e.target.value)}/>

                    <input type="email" placeholder='email' className='w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[5px] py-[10px]' value ={email} onChange={(e) => setEmail(e.target.value)}/>

                    <input type="password" placeholder='password' className='w-[80%] h-[50px] bg-white outline-none border-none rounded-lg px-[5px] py-[10px]' value ={password} onChange={(e) => setPassword(e.target.value)}/>

                    <button className='bg-white text-black px-[10px] py-[5px] rounded-lg'>Sign Up</button>

                    <p className='text-white cursor-pointer' onClick={()=>navigate("/login")}>Already have an Account? <span className='text-[#58a8d6]'>Login</span></p>

                </form>
            </div>
        </div>
    )
}

export default SignUp

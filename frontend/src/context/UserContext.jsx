import axios from 'axios'
import React, { createContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export const dataContext = createContext()
function UserContext({children}) {
    let navigate=useNavigate()
    const [userData, setUserData] = useState(null)

    const serverUrl="http://localhost:8000"

    const getUserData = async() => {
        try {
            let {data} = await axios.get(serverUrl + "/api/getuserdata", {
                withCredentials:true
            })
            setUserData(data)
        } catch (error) {
            navigate("/login")
            console.log(error);
        }
    }

    useEffect(() => {
        getUserData()
    },[])


    const value = {
        serverUrl,userData,setUserData,getUserData
    }
    
    return (
        <dataContext.Provider value={value}>
            {children}
        </dataContext.Provider>
        
    )
}

export default UserContext

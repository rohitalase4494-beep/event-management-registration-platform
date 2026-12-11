import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/axios";

const AuthContext = createContext();
export const AuthProvider = ({children})=>{
    const[organization,setOrganization]=useState(null)
    const[loading,setLoading]=useState(true)
    useEffect(()=>{
        const checkLogIn = async()=>{
            const token = localStorage.getItem('orgToken');
            if(!token){
                setLoading(false)
                return;
            }
            try{
            const{data}=await API.get('/auth/me');
            setOrganization(data)
            }catch(error){
             localStorage.removeItem('orgToken');
             setOrganization(null)
            }finally{
                setLoading(false)
            }
        }
        checkLogIn();
    },[])

    const login = async(email,password)=>{
        const{data}=await API.post('/auth/login',{email,password});
        localStorage.setItem('orgToken',data.token);
        setOrganization(data);
        return data;
    };

    const register=async(formData)=>{
        const {data}=await API.post('/auth/register',formData);
        localStorage.setItem('orgToken',data.token)
        setOrganization(data)
        return data
    };
    const logOut=()=>{
        localStorage.removeItem('orgToken')
        setOrganization(null)
    };
    return(
        <AuthContext.Provider value={{organization, loading, login, register, logOut}}>
          {children}
        </AuthContext.Provider>
    )
} 
export const useAuth = () =>useContext(AuthContext)
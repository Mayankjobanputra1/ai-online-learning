"use client"
import { SelectedChptersIndexContext } from '@/context/SelectedChaptersIndexContext';
import { UserDetailContext } from '@/context/UserDetailContext';
import { useUser } from '@clerk/nextjs'
import axios from 'axios'
import React, { useEffect, useState } from 'react'


function Provide({children}) {


    const {user} = useUser();
    const [userDetail,setUserDetail] = useState();
    const [SelectedChaptersIndex,setSelectedChapterIndex] = useState(0);

    useEffect(()=>{
        user && CreateNewUser();
    },[user])
    const CreateNewUser= async()=>{
        const result = await axios.post('/api/user',{
            name :user?.fullName,
            email:user?.primaryEmailAddress?.emailAddress
        });
        console.log(result.data);
        setUserDetail(result.data);
    }
  return (
    <UserDetailContext.Provider value={{userDetail,setUserDetail}}>
      <SelectedChptersIndexContext.Provider value={{SelectedChaptersIndex,setSelectedChapterIndex}}>
    <div>{children}</div>
    </SelectedChptersIndexContext.Provider>
    </UserDetailContext.Provider>
  )
}

export default Provide
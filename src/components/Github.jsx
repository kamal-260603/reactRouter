// import React from 'react'
// import { useEffect,useState } from 'react';
import { useLoaderData } from 'react-router-dom';
function Github() {
    const data = useLoaderData();
    // const[data,setData] = useState({});
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/kamal-260603')
    //     .then((res)=> res.json())
    //     .then((res)=>setData(res))
    // },[])
  return (
    <div className='bg-gray-600 text-white text-3xl m-4 p-4'>
      Github followers:{data.followers}
    </div>
  )
}

export default Github

export const githubInfoLoader = async()=>{
    const response = await fetch('https://api.github.com/users/kamal-260603')
    return response.json()
}

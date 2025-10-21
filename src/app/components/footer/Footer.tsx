"use client"

import { useEffect } from "react"
import { text } from "stream/consumers";

export default function Footer() {
    useEffect(()=>{
  console.log("Fetch call from useEffect");
    //     fetch("https://fakestoreapi.com/products")
    //     .then((response)=> response.json())
    //     .then((data)=> console.log(data))
    //     .catch((error)=> console.log("Error fetching data :", error))
    },[]);
    
  console.log("Display Footer");

  return <div style={{height:"200px", backgroundColor:"yellow", fontSize:"100px"}} >Footer</div>
  
}

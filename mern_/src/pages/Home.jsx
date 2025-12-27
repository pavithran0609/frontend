import React from 'react'

const Home = ({name,age}) => {  //(props)
  return (
    //<div>{props.name}</div>
    
    //function componenet only one paralleml component   
    //fregment example
    <>
    <div>{name}</div>
    <div>{age}</div>  
    </>
  )
}

export default Home 
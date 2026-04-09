import axios from 'axios'
import React, { useState } from 'react'
import { Await, Link } from 'react-router-dom'

const Signin = () => {
  // declare our states here 
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")    
// define 3 states for hosting data 
const[loading,setLoading]=useState("")
const[success,setSuccess]=useState("")
const[error,seterror]=useState("")

// function to handle submit 
const handlesubmit= async (e) =>{
  e.preventDefault()
  setLoading("please wait...")
  // create an empty digital envelope
  const formdata=new FormData()
  formdata.append("email",email)
  formdata.append("password",password)
  try {
    const response =await axios.post("http://kasusyakifaru.alwaysdata.net/api/signin",formdata)
    setSuccess(response.data.message)
    setLoading("")
  } catch (error) {
    
  }
  
}

  return (
    <div className='row mt-2 justify-content-center'>
        <div className='col-md-6 card shadow'>
            <h1>sign in</h1>
            {/* bind the states  */}
            <h2 className='text-warning'>{loading}</h2>
            <h2 className='text-success'>{success}</h2>
            <h2 className='text-danger'>{error}</h2>
            <form action="" onSubmit={handlesubmit}>
                <input type="text" placeholder='Email' className='form-control'onChange={(e)=> setEmail(e.target.value)}/>
                <br />
                <input type="password" placeholder='Password' className='form-control'onChange={(e)=> setPassword(e.target.value)}/>
                <br />
                <button type='submit' className='btn btn-success w-100'>signin</button>
                <p>Don't have an account?<Link to="/signup">signup</Link></p>
            
            </form>

        </div>

    </div>
  
  )
}

export default Signin
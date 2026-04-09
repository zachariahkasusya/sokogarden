import axios from 'axios'
import React, { useState } from 'react'




const Addproduct = () => {
    // declare our states here 
    const [product_name, setProductName] = useState("")
    const [product_description, setDescription] = useState("")
    const [product_cost, setCost] = useState("")
    const [product_photo, setProductPhoto] = useState("")
    // 3 ststes for psting data 
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, seterror] = useState("")

    // function to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait....")
        const formdata = new FormData()
        formdata.append("product_name", product_name)
        formdata.append("product_description", product_description)
        formdata.append("product_cost", product_cost)
        formdata.append("product_photo", product_photo)
        try {
            const response = await axios.post("http://kasusyakifaru.alwaysdata.net/api/add_product", formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {

        }

    }
    return (
        <div className='row justify-content-center mt-2'>
            <div className='col-md-8 card shadow p-4'>
                <h1 className='text-dark'>Add product</h1>
                {/* bind the states  */}
                <h6 className='text-warning'>{loading}</h6>
                <h6 className='text-success'>{success}</h6>
                <h6 className='text-danger'>{error}</h6>

                <form action="" onSubmit={handlesubmit}>
                    <input type="text" placeholder='Enter productname' className='form-control' onChange={(e) => setProductName(e.target.value)} /><br />

                    <textarea name="" className='form-control' id="" placeholder='enter product decsription' onChange={(e) => setDescription(e.target.value)} ></textarea><br />
                    <input type="number" placeholder='Cost' onChange={(e) => setCost(e.target.value)} className='form-control' /><br />
                    <input type="file" accept="image/*" name="" id="" className='form-control' onChange={(e) => setProductPhoto(e.target.files[0])} /><br />
                    <button className='btn btn-success w-100' type='submit' >Add product</button>
                    {/* 3 states posting data  */}

                </form>
            </div>
        </div>
    )
}

export default Addproduct
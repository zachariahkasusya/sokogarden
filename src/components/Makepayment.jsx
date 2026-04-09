import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
const Makepayment = () => {
    const { singleproduct } = useLocation().state || {}
    const imagepath = "http://kasusyakifaru.alwaysdata.net/static/images/"
    // declare the states here  
    const [phone, setPhone] = useState("")
    const [amount,setAmount] =useState("")

    // states for posting data 
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")
    // functuion to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait....")
        //  create an empty didgital envelope 
        const formdata = new FormData()
        formdata.append("phone", phone)
        formdata.append("amount",singleproduct.product_cost)
        try {
            const response = await axios.post("http://kasusyakifaru.alwaysdata.net/api/mpesa_payment", formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {
            setError(error.message)
            setLoading("")
        }
    }



    return (
        <div className="row justify-content-center">
            <h1 className='text-success'>make payment - Lipa na Mpesa</h1>
            <div className='col-md-6  card shadow p-4'>
                {/* image goes here   */}
                <img src={imagepath + singleproduct.product_photo} alt=""  style={{ height: "400px", objectFit: "initial" }} />

                <h4 className='text-primary text-start'>{singleproduct.product_name}</h4>
                <p className='text-start'>{singleproduct.product_description}</p>
                <b className='text-start text-danger'>${singleproduct.product_cost}</b>

                {/* bind the state  */}
                <h6 className='warning'>{loading}</h6> 
                <h6 className='success'>{success}</h6>
                <h6 className='danger'>{error}</h6>
                <form action="" onSubmit={handlesubmit}>
                    <input type="number" className="form-control " placeholder='enter phone +254xxxxxxxxx ' onChange={(e) => setPhone(e.target.value)} /><br />
                    <button type='submit' className='btn btn-success w-100'>Make payment ($)</button>
                </form>

            </div>
        </div>
    )
}

export default Makepayment
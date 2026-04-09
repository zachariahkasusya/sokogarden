import axios from 'axios'
import React,{useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'

const Getproducts = () => {
      let navigate = useNavigate();
    // declare our states here 
    const[loading,setLoading]=useState("")
    const[products,setProducts]=useState([])
    const[error,setError]=useState("")
    // function to get products 
    const getproducts =async()=>{
        setLoading("please wait ...")
        try {
            const response =await axios.get("http://kasusyakifaru.alwaysdata.net/api/getproducts")
            setProducts(response.data)
            setLoading("")
        } catch (error) {
            
        }
    }
    // call the function 
    useEffect(()=>{
        getproducts()
    },[])
    console.log(products)
    const imagepath= "http://kasusyakifaru.alwaysdata.net/static/images/"
  return (
    <div className="container-fluid">
        <div className='row'>
            <h6 className='text-warning'>Available products</h6>
            {/* bind the states  */}
            <h6 className='text-warning text-center'>{loading}</h6>
            <h6 className='text-danger text-center'>{error}</h6>
             
            {products.map(singleproduct=>(
                <div className="col-md-3  mb-3 ">
                    <div className='card shadow h-100'>

                    
                     

                    {/* image goes here  */}
                    <img src={imagepath + singleproduct.product_photo} alt="" style={{height:"250px"}} />
                    {/* cardbody goes here   */}
                    <div className="card-body quintessential-regular">
                        {/* products name goes here   */}
                            <h1>{singleproduct.product_name}</h1>
                       
                        {/* product description goes here  */}
                        <p >{singleproduct.product_description}</p>
                        {/* product cost goes here  */}
                        <b className='text-success quintessential-regular'>${singleproduct.product_cost}</b><br />
                        {/* product purchase goes here  */}
                        <button className='btn btn-danger w-100' onClick={()=>navigate("makepayment",{state :{singleproduct}})} >purchase now </button>

                    </div>

                </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Getproducts
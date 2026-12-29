import { useState } from "react"

function Contact(){
const [formData,setFormData]=useState({
name:"",
email:"",
message:""
})

const handleChange =(e)=>{
   setFormData(prev=>({
    ...prev, [e.target.name]:e.target.value
   }))
}

const handleSubmit=(e)=>{
    e.preventDefault();
    console.log(formData);

    alert("form submited pls check console")
}



    return(
        <div className="d-flex justify-content-center align-items-center vh-100" style={{
            backgroundImage:"url(https://as2.ftcdn.net/v2/jpg/05/31/98/03/1000_F_531980376_IwwQsYdPCUJR6H0DCnGzazCPxj9jqLYa.jpg)",
            backgroundSize:"cover",
backgroundRepeat:"no-repeat"
        }}>
            <div className="card p-4 shadow-lg text-center bg-danger-subtle">
              <h4> Contact</h4>  
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" value={formData.name} onChange={handleChange} required
                     className="form-control " name="name"/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" value={formData.email} onChange={handleChange} required
                    className="form-control " name="email"/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea value={formData.message} onChange={handleChange} required
                    className="form-control" name="message"></textarea>
                </div>
                <button className="btn btn-info w-100">Submit</button>
              </form>
            </div>
        </div>
    )
}
export default Contact
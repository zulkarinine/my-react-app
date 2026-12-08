import { useRef, useState } from "react"


export function UncontrolledForm() {

    const [errors,setErrors] = useState({})

   const nameRef = useRef("")
   const emailRef = useRef("")
   const passwordRef = useRef("")


   const validate = () => {

    const newErrors = {}

    if(!nameRef.current.value) {
        newErrors.name = "Username is requred"
    }

    if(!emailRef.current.value) {
        newErrors.email = "Email required"
    }
    if(!passwordRef.current.value) {
        newErrors.password = "Password required"
    } else if (
        passwordRef.current.value.length < 6
    ) {
        newErrors.password = "Password must be more than 6 characters"
    }

    setErrors(newErrors)
    

    if(!Object.keys(newErrors) > 0) {
        return
    }
   }
   
   const handleSubmit = (e) => {
        e.preventDefault()
        const data = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
        }

        const isValid = validate()

        if(!isValid) {
            return
        }
    }


    return(
        <>
        <form className="formBody" onSubmit={handleSubmit} > 
            <div className="formContainer"> 
                <label className="inputText"> Username </label>
                <input name="name" type="text" ref={nameRef} className="input" placeholder=" Enter username" />
                {errors.name && (<p> {errors.name} </p>)}
               
                <label className="inputText" > Email </label>
                <input name="email" type="email" ref={emailRef} className="input" placeholder=" Enter Email Address" />
                {errors.email && (<p> {errors.email} </p>)}
               
                <label className="inputText" > Password </label>
                <input name="password" type="password" ref={passwordRef} className="input"  placeholder=" Enter password" />
                {errors.password && (<p> {errors.password} </p>)}
                
                <div className="btnGroup">
                    <button  className="btn" >Clear Input</button>
                    <button type="submit" className="btn" >Submit</button>
                </div>
            </div>       
        </form>       
        </>
    )
}

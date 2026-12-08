import { useState } from "react"


export function MyForm() {

    const [input,setInput] = useState({
        username: "",
        email: "",
        password: "",
    })

    const [errors,setErrors] = useState({
        username: "",
        email: "",
        password: "",
    })

    const handleInput = (e) => {
        const {name,value} = e.target ;
        setInput((prev) => ({
            ...prev,
            [name]:value
    }))
    }

    const validate = () => {
       const  newErrors = {};

    if (!input.username.trim()) {
        newErrors.username = "Username required"
    }
    if (!input.email.trim()) {
        newErrors.email = "email required"
    }
    if (!input.password.trim()) {
        newErrors.password = "password required"
    } else if 
        (input.password.length < 6) {
            newErrors.password = "Password cannot be less than 6 characters"
    }

    setErrors(newErrors)
    if (Object.keys(newErrors) > 0) {
        return;
    }
}

    const handleSubmit = (e) => {
        e.preventDefault()

        const isValid = validate()

        if(!isValid) {
            return
        }

        setInput({
            username: "",
            email: "",
            password: "",

        });

        setErrors({})
    }


    return(
        <>
        <form className="formBody" onClick={handleSubmit} > 
            <div className="formContainer"> 
                <label className="inputText"> Username </label>
                <input name="username" type="text" value={input.username} onChange={handleInput} className="input" placeholder=" Enter username" />
                {errors.username && ( <p style={{color: "red"}} >{errors.username}</p>)}
                <label className="inputText" > Email </label>
                <input name="email" type="email" value={input.email} onChange={handleInput} className="input" placeholder=" Enter Email Address" />
                {errors.email && ( <p>{errors.email}</p>)}
                <label className="inputText" > Password </label>
                <input name="password" type="password" value={input.password}onChange={handleInput} className="input" placeholder=" Enter password" />
                {errors.password && ( <p>{errors.password}</p>)}
                <div className="btnGroup">
                    <button  className="btn" >Clear Input</button>
                    <button type="submit" className="btn" >Submit</button>
                </div>
                
            </div>       
        </form>       
        </>
    )
}
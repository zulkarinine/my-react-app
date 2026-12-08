import { useRef, useState } from "react"


function validate(data) {
    const errors = {}
    
    if (!data.name.trim()) {
    errors.name = "Name is required"}
    
    if (!data.email.trim()) {
    errors.email = "Email is required"}
    
    if (!data.password) {
    errors.password = "Password is required"}
    else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters"}
    
    if (data.password !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match"}
    
    return errors
}

export function SignUpForm() {
    const [form,setForm] = useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })

    const [error,setError] = useState("")
    
    const handleInput = (e) => {
        const {name,value}  = e.target;
        setForm({
            ...form,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const validateErrors = validate(form)
            setError(validateErrors)
            if(Object.keys(validateErrors).length > 0) return
            console.log(form)
    }
    
    
    console.log("typed:", form)
    
    return (
        <form onSubmit={handleSubmit}>
            <div>
            <label> Name </label>
            <input name="name" value={form.name} onChange={handleInput} /> <br />
            
            </div>

            <div>
            <label> Email </label>
            <input name="email" value={form.email} onChange={handleInput} /> <br />
            
            </div>

            <div>
            <label> Password </label>
            <input name="password" value={form.password} onChange={handleInput} /> <br />
         
            </div>

            <div>
            <label> confirmPassword </label>
            <input name="confirmPassword" value={form.confirmPassword} onChange={handleInput} /> <br />
            
            </div>

            <button type="submit" >Submit</button>
        </form> 
    )
}

export function UncontrolledSignUpForm() {

    const nameRef = useRef("")
    const emailRef = useRef("")
    const passwordref = useRef("")
    const confirmPasswordRef = useRef("")

    const handleSubmit = (e) => {
        e.preventDefault()
        const data = {
            name: nameRef.current?.value,
            email: emailRef.current?.value,
            password: passwordref.current?.value,
            confirmPassword: confirmPasswordRef.current?.value
        }
        console.log(data)
    }

    return (
       <form onSubmit={handleSubmit}>
            <label> Name </label>
            <input ref={nameRef} name="name"  /> <br />
            <label> Email </label>
            <input ref={emailRef} name="email"  /> <br />
            <label> Password </label>
            <input ref={passwordref} name="password" type="password" /> <br />
            <label> confirmPassword </label>
            <input ref={confirmPasswordRef} name="confirmPassword" type="password"  /> <br />
            <button type="submit" >Submit</button>
        </form> 
        
    )
}
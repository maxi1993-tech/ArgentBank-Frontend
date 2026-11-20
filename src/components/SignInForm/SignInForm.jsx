import { useState } from 'react';
import { getData } from '../../features/user/userApi.js';
import './SignInForm.css'

export function SignInForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleForm(e) {
        e.preventDefault()
        const data = {
            email: email,
            password: password
        }
        getData(data)
    }

    return (
        <form onSubmit={handleForm}>
            <div className="input-wrapper">
                <label htmlFor="username">Username</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" id="username" />
            </div>
            <div className="input-wrapper">
                <label htmlFor="password">Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" id="password" />
            </div>
            <div className="input-remember">
                <input type="checkbox" id="remember-me" />
                <label htmlFor="remember-me">Remember me</label>
            </div>

            <button className="sign-in-button">Sign In</button>
        </form>
    )
}

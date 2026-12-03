import { useState } from 'react';
import { connectUser } from '../../features/user/userApi.js';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import './SignInForm.css'

export function SignInForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const error = useSelector((state) => state.user.error)

    async function handleForm(e) {
        e.preventDefault()
        const data = {
            email: email,
            password: password
        }
        try {
            await dispatch(connectUser(data)).unwrap()
            navigate("/user")
        } catch {
            // L'erreur est rangée par le cas rejected et affichée par le <p role="alert"> avec useSelector.
        }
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
            {error && <p className="error" role="alert">{error}</p>}
        </form>
    )
}

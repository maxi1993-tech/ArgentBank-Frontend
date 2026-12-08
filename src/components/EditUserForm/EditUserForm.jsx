import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import './EditUserForm.css';
import { editUserName } from '../../features/user/userApi';
import { clearError } from '../../features/user/userSlice';

export function EditUserForm({ setIsEditing }) {
    const { userName, firstName, lastName } = useSelector((state) => state.user);
    const [newUserName, setNewUserName] = useState(userName)
    const [formError, setFormError] = useState("")
    const token = useSelector((state) => state.user.token)
    const error = useSelector((state) => state.user.error)

    const dispatch = useDispatch()

    async function handleForm(e) {
        e.preventDefault()
        const newUserNameTrim = newUserName.trim()
        if (newUserNameTrim === "") {
            setFormError("Veuillez renseigner ce champ")
            return
        }
        const username = {
            token: token,
            userName: newUserNameTrim,
        }
        try {
            await dispatch(editUserName(username)).unwrap()
            setIsEditing(false)
        } catch {
            // L'erreur est rangée par le cas rejected dans userSlice.js, et affichée par le <p role="alert">.
        }
    }

    return (
        <form className="edit-user-form" onSubmit={handleForm}>
            <h1>Edit user info</h1>

            <div className="edit-wrapper">
                <label htmlFor="username">User name:</label>
                <input
                    type="text"
                    id="username"
                    name="userName"
                    value={newUserName} onChange={(e) => setNewUserName(e.target.value)}
                    required
                />
            </div>

            <div className="edit-wrapper">
                <label htmlFor="firstname">First name:</label>
                <input type="text" id="firstname" value={firstName} disabled />
            </div>

            <div className="edit-wrapper">
                <label htmlFor="lastname">Last name:</label>
                <input type="text" id="lastname" value={lastName} disabled />
            </div>

            <div className="edit-actions">
                <button className="edit-content-button" type="submit">Save</button>
                <button className="edit-content-button" type="button" onClick={() => {
                    dispatch(clearError())
                    setIsEditing(false)
                }}>Cancel</button>
                {(error || formError) && <p className="error" role="alert">{error || formError}</p>}
            </div>
        </form>
    );
}

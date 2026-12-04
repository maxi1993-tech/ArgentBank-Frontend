import { useSelector } from 'react-redux';
import './EditUserForm.css';

export function EditUserForm({ setIsEditing }) {
    const { userName, firstName, lastName } = useSelector((state) => state.user);

    return (
        <form className="edit-user-form">
            <h1>Edit user info</h1>

            <div className="edit-wrapper">
                <label htmlFor="username">User name:</label>
                <input
                    type="text"
                    id="username"
                    name="userName"
                    defaultValue={userName ?? ''}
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
                <button className="edit-content-button" type="button" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
        </form>
    );
}

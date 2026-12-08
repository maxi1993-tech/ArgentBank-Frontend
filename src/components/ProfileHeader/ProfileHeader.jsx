import { EditUserForm } from '../EditUserForm/EditUserForm';
import './ProfileHeader.css'
import { useSelector } from 'react-redux';
import { useState } from 'react';

export function ProfileHeader() {
    const firstName = useSelector((state) => state.user.firstName);
    const lastName = useSelector((state) => state.user.lastName);
    const [isEditing, setIsEditing] = useState(false)

    return (
        <div className="header">
            {!isEditing ? <>
                <h1>Welcome back<br />{firstName}{" "}{lastName}!</h1>
                <button className="edit-button" onClick={() => setIsEditing(!isEditing)}>Edit Name</button>
            </> : <EditUserForm setIsEditing={setIsEditing} />}
        </div>
    )
}

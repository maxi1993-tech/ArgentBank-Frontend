import { Link, useNavigate } from 'react-router'
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa'
import bankLogo from '../../assets/argentBankLogo.png'
import { useSelector, useDispatch } from 'react-redux';
import { sendDeconnected } from '../../features/user/userSlice';
import './Nav.css'

export function Nav() {
    const token = useSelector((state) => state.user.token);
    const firstName = useSelector((state) => state.user.firstName);
    const navigate = useNavigate()
    const dispatch = useDispatch();

    function deconnectedUser() {
        dispatch(sendDeconnected())
        navigate("/sign-in")
    }

    return (
        <nav className="main-nav">
            <Link className="main-nav-logo" to="/">
                <img
                    className="main-nav-logo-image"
                    src={bankLogo}
                    alt="Argent Bank Logo"
                />
                <h1 className="sr-only">Argent Bank</h1>
            </Link>
            <div className="main-nav-item-container">
                {token ? <>
                    <Link className="main-nav-item" to="/user">
                        <FaUserCircle />
                        <span>{firstName}</span>
                    </Link>
                    <button className="main-nav-item" onClick={deconnectedUser}>
                        <FaSignOutAlt />
                        <span>Sign Out</span>
                    </button></> :
                    <Link className="main-nav-item" to="/sign-in">
                        <FaUserCircle />
                        <span>Sign In</span>
                    </Link>
                }
            </div>
        </nav>
    )
}

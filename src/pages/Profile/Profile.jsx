import { ProfileHeader } from "../../components/ProfileHeader/ProfileHeader"
import { Account } from "../../components/Account/Account"
import { accounts } from "../../data/accounts"
import { fetchProfile } from "../../features/user/userApi";
import { useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from "react-router"

export function Profile() {
    const token = useSelector((state) => state.user.token);

    const dispatch = useDispatch();

    useEffect(() => {
        if (token) {
            dispatch(fetchProfile(token));
        }
    }, [dispatch, token]);

    if (!token) return <Navigate replace to="/sign-in" />

    return (
        <>
            <title>Argent Bank - Profile</title>
            <ProfileHeader />
            <h2 className="sr-only">Accounts</h2>
            {accounts.map((account) => {
                return <Account
                    key={account.title}
                    title={account.title}
                    amount={account.amount}
                    description={account.description} />
            })
            }
        </>
    )
}

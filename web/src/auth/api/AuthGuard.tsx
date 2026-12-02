import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuthStore} from "../../login/hook/useAuthStore.ts";

interface AuthGuardProps {
    allowedRoles?: string[];
}

export default function AuthGuard({allowedRoles}: AuthGuardProps)
{
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const role = useAuthStore((state) => state.role);
    const location = useLocation();

    if (!isAuthenticated)
    {
        return <Navigate to="/login" state={{from: location}} replace />;
    }

    if (allowedRoles && (!role || !allowedRoles.includes(role)))
    {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
}
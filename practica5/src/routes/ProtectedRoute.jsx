import {Navigate} from "react-router-dom";
import LoadingSpinner from "../components/common/LoadingSpinner";
import{ useAuthStore } from "../store/authStore";

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuthStore();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
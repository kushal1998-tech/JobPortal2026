
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const ProtectAccess = ({ children }) => {
    const { user } = useSelector(store => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (user === null || user?.role !== "recruiter") {
            navigate('/');
        }
    }, [user, navigate]);

    if (!user || user?.role !== "recruiter") {
        return null;
    }

    return <>{children}</>;
};

export default ProtectAccess;

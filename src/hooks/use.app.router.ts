import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useAppRouter = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const lastValidPath = useRef(''); // fallback

    const goBack = () => {
        // Use browser history first
        if (window.history.length > 1) {
            navigate(-1);
        } else if (lastValidPath.current && lastValidPath.current !== location.pathname) {
            navigate(lastValidPath.current);
        } else {
            navigate('/dashboard');
        }
    };

    return {
        navigate,
        pathname: location.pathname,
        state: location.state,
        lastValidPath: lastValidPath.current,
        goBack
    }

}

export default useAppRouter;
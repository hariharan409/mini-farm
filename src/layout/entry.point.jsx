import GlobalLoader from "@/components/global.loader";
import ToastListener from "@/components/toast.listener";
import AppRouter from "@/router/app.router";
import { Toaster } from "react-hot-toast";



const EntryPoint = () => {

    return (
        <>
            <AppRouter />
            <GlobalLoader />
            {/* 
                <Toaster />:
                - This is the main component from 'react-hot-toast'.
                - It renders the toast notifications globally.
                - Should be placed at the root level of the app to ensure all toasts are visible.
            */}
            <Toaster />
            {/* 
                <ToastListener />:
                - A custom component that listens for Redux state changes related to toast messages.
                - It ensures that toasts are triggered based on global state updates.
                - Useful when toast messages need to be dispatched from Redux actions instead of directly in UI components.
            */}
            <ToastListener />
        </>
    )
}

export default EntryPoint;
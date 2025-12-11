import { Navigate, Route, Routes } from "react-router-dom";
import PageNotFound from "@/components/page.not.found";
import MainLayout from "@/layout/main.layout";
import Welcome from "@/modules/welcome/pages/welcome";
import CropMonitoring from "@/modules/crops/pages/crop.monitoring";
import CropAdd from "@/modules/crops/pages/crop.add";

const AppRouter = () => {

    return(
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Navigate to="/welcome" replace />} />
                <Route path="/welcome" element={<Welcome />} />
                <Route path="/crop-monitoring" element={<CropMonitoring />} />
                <Route path="/crop-add" element={<CropAdd />} />
                <Route path="*" element={<PageNotFound />} />
            </Route>
        </Routes>
    )
}

export default AppRouter;
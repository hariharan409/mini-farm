import { Navigate, Route, Routes } from "react-router-dom";
import PageNotFound from "@/components/page.not.found";
import MainLayout from "@/layout/main.layout";
import QuickAccess from "@/modules/quick-access/pages/quick.access";
import CropList from "@/modules/crops/pages/crop.list";
import CropAdd from "@/modules/crops/pages/crop.add";
import CropView from "@/modules/crops/pages/crop.view";

const AppRouter = () => {

    return(
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Navigate to="/quick-access" replace />} />
                <Route path="/quick-access" element={<QuickAccess />} />
                <Route path="/crop-list" element={<CropList />} />
                <Route path="/crop-add" element={<CropAdd />} />
                <Route path="/crop/:id" element={<CropView />} />
                <Route path="*" element={<PageNotFound />} />
            </Route>
        </Routes>
    )
}

export default AppRouter;
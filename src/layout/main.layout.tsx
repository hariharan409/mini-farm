import { Outlet } from "react-router-dom";
import AppHeader from "./app.header";

const MainLayout = () => {
  return (
    <div className="flex flex-col h-screen w-screen text-foreground overflow-hidden">
      <AppHeader />
      <main className="flex-1 overflow-auto p-4">
        <div className="max-w-7xl h-full mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
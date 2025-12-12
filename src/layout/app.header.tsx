import EpicHeading from "@/components/epic/text/epic.heading";
import { cn } from "@/lib/utils"
import { Link } from "react-router-dom";


const AppHeader = () => {

    return (
        <header className={cn(
            "w-full h-10 px-4 flex items-center justify-between",
            "backdrop-blur-md bg-white/10 border-b border-border shadow-sm"
        )}
        >
            <Link to="/quick-access">
                <EpicHeading level={5} className="text-primary">MiniFarm 🌱</EpicHeading>
            </Link>
        </header>
    )
}

export default AppHeader;


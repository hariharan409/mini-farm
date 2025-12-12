import EpicButton from "@/components/epic/button/epic.button";
import EpicDescription from "@/components/epic/text/epic.description";
import EpicHeading from "@/components/epic/text/epic.heading";
import useAppRouter from "@/hooks/use.app.router";


const Welcome = () => {
    const { navigate } = useAppRouter();

    return (
        <div className="relative w-full h-full rounded-md overflow-hidden shadow-xl">
            <img
                src="https://images.unsplash.com/photo-1462400362591-9ca55235346a?q=80&w=1732&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Nature Background"
                className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent backdrop-blur-[2px]" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <div className="animate-fadeUp">
                    <EpicHeading level={1} className="text-white drop-shadow-lg mb-2">Welcome to MiniFarm 🌱</EpicHeading>
                    <EpicDescription className="text-white/90 max-w-xl mb-6 text-lg">Grow smarter. Track crops, monitor progress, and manage your farming journey beautifully.</EpicDescription>
                    <EpicButton size="lg" variant="danger" onClick={() => navigate("/quick-access")} className="mt-2">Enter MiniFarm →</EpicButton>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
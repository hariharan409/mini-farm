import EpicCard from "@/components/epic/card/epic.card";
import EpicHeading from "@/components/epic/text/epic.heading";
import { WELCOME_ITEMS } from "@/modules/welcome/data/welcome.items";
import useAppRouter from "@/hooks/use.app.router";
import EpicImage from "@/components/epic/image/epic.image";
import EpicMuted from "@/components/epic/text/epic.muted";
import EpicSectionIntro from "@/components/epic/layout/epic.section.intro";

const Welcome = () => {
    const { navigate } = useAppRouter();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title="Welcome to Epic Farm" description="Choose a section to start exploring your farm." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WELCOME_ITEMS.map((item, index) => (
                    <EpicCard
                        key={index}
                        variant="soft"
                        padding="none"
                        rounded="lg"
                        className="overflow-hidden relative cursor-pointer"
                        onClick={() => navigate(item.link)}
                    >
                        <EpicImage src={item.imageUrl} alt={item.title} aspect="square" rounded="lg" />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/100 to-transparent p-2">
                            <EpicHeading level={5} className="text-white capitalize">{item.title}</EpicHeading>
                            <EpicMuted className="text-white">{item.description}</EpicMuted>
                        </div>
                    </EpicCard>
                ))}
            </div>
        </div>
    );
};

export default Welcome;

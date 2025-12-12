import EpicCard from "@/components/epic/card/epic.card";
import EpicHeading from "@/components/epic/text/epic.heading";
import EpicDescription from "@/components/epic/text/epic.description";

interface EpicSectionIntroProps {
    title: string;
    description?: string;
    children?: React.ReactNode;
}

const EpicSectionIntro = ({ title, description, children }: EpicSectionIntroProps) => {
    return (
        <EpicCard variant="flat" padding="lg" rounded="md" className="animate-fadeUp">
            <div className="flex flex-col items-center text-center gap-2">
                <EpicHeading level={1}>{title}</EpicHeading>
                {description && (<EpicDescription>{description}</EpicDescription> )}
                {children && <div className="mt-2">{children}</div>}
            </div>
        </EpicCard>
    );
};

export default EpicSectionIntro;

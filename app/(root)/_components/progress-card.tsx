import { SegmentedProgress } from "@/app/(root)/_components/segmented-progress";

interface ProgressItem {
    label: string;
    value: number;
    className: string;
}

interface ProgressProps {
    title: string;
    subtext: string;
    amount?: number;
    description?: string;
    values: [ProgressItem, ProgressItem];
}

const ProgressCard = ({
                          title,
                          subtext,
                          amount,
                          description,
                          values,
                      }: ProgressProps) => {
    return (
        <>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col">
                    <span className="text-xl font-bold">{title}</span>
                    <span className="text-xs text-muted-foreground">
                        {subtext}
                    </span>
                </div>

                <div className="flex flex-col">
                    <span className="text-4xl font-bold">
                        {amount && `TSh ${amount.toLocaleString()}`}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {description}
                    </span>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                    {values.map((item) => (
                        <span key={item.label} className="text-xs font-bold">
                            TSh {item.value.toLocaleString()}
                        </span>
                    ))}
                </div>

                <SegmentedProgress items={values} />

                <div className="flex justify-between">
                    {values.map((item) => (
                        <span
                            key={item.label}
                            className="text-xs text-muted-foreground"
                        >
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
};

export default ProgressCard;
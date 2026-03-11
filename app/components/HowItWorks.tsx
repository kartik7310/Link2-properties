import { FileText, CalendarPlus, UserCheck } from "lucide-react";

const steps = [
    {
        icon: <FileText className="h-8 w-8 text-blue-500" />,
        bg: "bg-blue-50",
        title: "1. Select Project",
        subtitle: "Choose from Listings",
    },
    {
        icon: <CalendarPlus className="h-8 w-8 text-orange-400" />,
        bg: "bg-orange-50",
        title: "2. Book VC Slot",
        subtitle: "Pick Date & Time",
    },
    {
        icon: <UserCheck className="h-8 w-8 text-orange-300" />,
        bg: "bg-orange-50",
        title: "3. Meet Builder Live",
        subtitle: "From Your Home",
    },
];

const HowItWorks = () => {
    return (
        <section className="w-full py-10 px-4 bg-white">

            <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px w-16 bg-gray-300" />
                <h2 className="text-2xl font-bold text-gray-800 whitespace-nowrap">How It Works</h2>
                <div className="h-px w-16 bg-gray-300" />
            </div>


            <div className="flex flex-col sm:flex-row items-center justify-center">
                {steps.map((step, index) => (
                    <div key={index} className="flex sm:flex-row flex-row items-center">

                        <div className="flex items-center gap-3 py-3 sm:py-0">
                            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${step.bg} shrink-0`}>
                                {step.icon}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-800">{step.title}</p>
                                <p className="text-xs text-gray-500">{step.subtitle}</p>
                            </div>
                        </div>


                        {index < steps.length - 1 && (
                            <>

                                <span className="mx-5 text-gray-300 text-xl hidden sm:block">→</span>

                                <span className="my-1 text-gray-300 text-xl block sm:hidden rotate-90">→</span>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
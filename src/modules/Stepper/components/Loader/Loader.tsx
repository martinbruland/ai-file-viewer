

interface LoaderInterface {
    currentStep: number;
    maxSteps: number;
}

const Loader = ({ currentStep, maxSteps }: LoaderInterface) => {

    const progressPercentage = (currentStep / maxSteps) * 100;

    return (
        <div className="w-full mb-6">
            <div className="relative w-full h-2 bg-gray-200 overflow-hidden">
                <div
                    className="absolute top-0 left-0 h-full bg-[#2F4960] transition-width duration-300"
                    style={{ width: `${progressPercentage}%` }}
                />
            </div>
        </div>
    );
};

export default Loader;
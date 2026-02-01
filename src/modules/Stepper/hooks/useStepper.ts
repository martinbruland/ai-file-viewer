import { useState } from "react";


const useStepper = () => {

  const initialStep = 1;
    
  const [currentStep, setCurrentStep] = useState(initialStep);

  const nextStep = () => {
      setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetStep = () => {
    setCurrentStep(initialStep);
  };

  const renderComponents = (elements: JSX.Element[]): JSX.Element | null => {
    const listIndex = currentStep - 1;
    if (listIndex < 0 || listIndex >= elements.length) {
        console.warn(`renderComponents: Invalid step ${currentStep}. No component to render.`);
        return null;
    }
    return elements[listIndex];
};

  return {
    currentStep,
    nextStep,
    prevStep,
    resetStep,
    renderComponents,
  };
};

export default useStepper;
import { Labels } from "../../types/types";
import Button from "../Button/Button";

interface NavigationInterface {
    prevAction?: () => void;
    nextAction?: () => void;
    doneAction?: () => void;
    disabled?: boolean;
    labels?: Labels;
};

const Navigation = ({ prevAction, nextAction, doneAction, disabled, labels }: NavigationInterface) => {
    const textLabels: Labels = labels ?? {
        previous: "Previous",
        next: "Next",
        done: "Done"
    };
    return (
        <div className="w-full flex">
            {prevAction && <Button label={textLabels.previous} action={prevAction} /> }
            <div className="w-full"></div> {/* Spacer */}
            {nextAction && <Button label={textLabels.next} action={nextAction} disabled={disabled} /> }
            {doneAction && <Button label={textLabels.done} action={doneAction} /> }
        </div>
    );
};

export default Navigation;
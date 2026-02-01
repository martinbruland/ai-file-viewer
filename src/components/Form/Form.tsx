import { FormEvent } from "react"

interface Interface {
    submitLabel: string
    onSubmit: (data: FormData) => void
    children: React.ReactNode
}

const Form = ({ submitLabel, onSubmit, children }: Interface) => {

    const onSubmitHandler = (event: FormEvent<HTMLFormElement>) => {
        
        event.preventDefault();

        const formElement: HTMLFormElement = event.currentTarget;

        const formData = new FormData(formElement)
    
        onSubmit(formData);
    };

    return (
        <form className="flex flex-col gap-4" onSubmit={(event) => onSubmitHandler(event)}>
            { children }
            <input 
                type="submit" 
                value={submitLabel} 
                className="w-fit px-4 py-3 rounded-md text-xs bg-slate-500 text-white text-center cursor-pointer" 
            />
        </form>
    )
}

export default Form;
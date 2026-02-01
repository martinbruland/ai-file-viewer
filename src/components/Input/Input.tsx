import { HTMLInputTypeAttribute } from "react";

interface Interface {
    label: string
    id: string
    name: string
    type: HTMLInputTypeAttribute
    required?: boolean
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({label, id, name, type, required, placeholder, value, onChange }: Interface) => {
    return (
        <span className="flex flex-col gap-1">
            <label className="text-xs" htmlFor={id}>{label}</label>
            <input
                id={id}
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="p-2 rounded-sm border text-xs"
            />
        </span>
    )
};

export default Input
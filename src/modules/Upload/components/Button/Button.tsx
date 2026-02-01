interface ButtonInterface {
    label: string;
    action: () => void;
    disabled?: boolean;
};

const Button = ({label, action, disabled}: ButtonInterface) => {
    return (
        <button onClick={action} disabled={disabled} className='self-end border w-fit py-2 px-4 rounded-md text-xs hover:bg-gray-50 disabled:opacity-50 cursor-pointer disabled:cursor-default'>
            {label}
        </button>
    )
};

export default Button;
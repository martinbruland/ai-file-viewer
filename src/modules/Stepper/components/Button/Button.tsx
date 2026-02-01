

interface ButtonInterface {
  label: string;
  disabled?: boolean;
  action: () => void;
}

  const Button = ({ label, disabled, action }: ButtonInterface) => {
    return (
      <button
        className="px-6 py-2 text-sm font-light rounded-sm bg-[#2F4960] text-white disabled:bg-slate-500 cursor-pointer"
        onClick={() => action()}
        disabled={disabled}
      >
        {label}
      </button>
    );
  };
  
  export default Button;
  
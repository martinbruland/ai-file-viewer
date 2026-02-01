
interface Interface {
    label: string
    action: () => void
}

const Button = ({label, action}: Interface) => {
    return <button 
        className="px-3 py-2 text-xs cursor-pointer rounded-md bg-slate-600 text-white"
        onClick={action}
    >
        { label }
    </button>
}

export default Button
interface CheckboxInterface {
    label: string;
    action: () => void;
    checked: boolean;
};

const Checkbox = ({label, action, checked}: CheckboxInterface) => {
    return (
        <div className="flex items-center gap-2">
          <label className="text-sm">{label}</label>
          <input type="checkbox" checked={checked} onChange={action} />
        </div>
    )
};

export default Checkbox;
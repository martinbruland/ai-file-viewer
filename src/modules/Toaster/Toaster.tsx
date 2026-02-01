import useToaster from "./hooks/useToaster";
import Toast from "./components/Toast/Toast";

const Toaster = () => {
    
    const { toasts } = useToaster();

    return (
        <div className="fixed top-4 right-4 w-96 flex flex-col gap-4">
            {toasts.map((toast) => (
                <Toast key={toast.id} toast={toast}/>
            ))}
        </div>
    )
};

export default Toaster;
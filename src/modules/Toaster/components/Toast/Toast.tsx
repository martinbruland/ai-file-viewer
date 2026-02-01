import { Toast as ToastObject, ToastType } from "../../types/types";
import useToaster from "../../hooks/useToaster";
import { IoIosCloseCircleOutline } from "react-icons/io";


const Toast = ({ toast }: { toast: ToastObject }) => {

    const { dismissToast } = useToaster();

    const getToastColor = (type: ToastType) => {
        switch (type) {
            case "success":
                return "bg-green-100 border-green-400 text-green-700";
            case "error":
                return "bg-red-100 border-red-400 text-red-700";
            case "info":
                return "bg-blue-100 border-blue-400 text-blue-700";
            case "warning":
                return "bg-yellow-100 border-yellow-400 text-yellow-700";
            default:
                return "bg-gray-100 border-gray-400 text-gray-700";
        }
    };

    return (
        <div
            className={`border-l-4 p-4 ${getToastColor(toast.type)} shadow-md flex justify-between items-center min-h-20`}
        >
            <p className="text-sm text-black font-medium">{toast.message}</p>
            <button
                className="text-xs text-black self-start aspect-square w-5 flex items-center justify-center"
                onClick={() => dismissToast(toast.id)}
            >
                <IoIosCloseCircleOutline size={20} />
            </button>
        </div>
    )
};

export default Toast;
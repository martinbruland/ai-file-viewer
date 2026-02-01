interface LoaderInterface {
};

const Loader = ({}: LoaderInterface) => {
    return (
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-slate-200 h-full aspect-square" />
    )
};

export default Loader;
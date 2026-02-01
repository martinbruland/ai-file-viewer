import { ShimmerDiv } from "shimmer-effects-react";

interface Interface {
    className?: string
    children?: React.ReactNode
    loading?: boolean
}

const Card = ({className, children, loading}: Interface) => {
    return <div className={`flex flex-col gap-4 shadow-md p-4 rounded-md overflow-hidden relative ${className}`}>
        {loading ? <div className="absolute top-0 left-0 bottom-0 right-0"> <ShimmerDiv mode="light"  height={'100%'} width={'100%'} className="border-none" /> </div> : children}
    </div>
}

export default Card
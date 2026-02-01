

interface Interface {
    children?: React.ReactNode
}

const Content = ({children}: Interface) => {
    return <main className="w-full h-full flex flex-col items-center justify-center px-10 bg-slate-50"> {children} </main>
}

export default Content
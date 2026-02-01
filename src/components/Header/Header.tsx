



interface Interface {
    children?: React.ReactNode
}

const Header = ({children}: Interface) => {
    return <header className="bg-slate-200 w-full h-14 px-10 flex items-center justify-between"> { children } </header>
}

export default Header




interface Interface {
    label: string
    src: string
}

const Link = ({label, src}: Interface) => {
    return <a className="text-xs underline text-left" href={src}> {label} </a>
}

export default Link
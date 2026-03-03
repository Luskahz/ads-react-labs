import Logo from "./logo"

export default function Header(){
    return(
        <header className="flex flex-col h-15 min-w-full bg-gray-700 absolute top-0 left-0 p-2">
            <Logo />
            <nav>
                <ul>
                </ul>
            </nav>
        </header>
    )
}
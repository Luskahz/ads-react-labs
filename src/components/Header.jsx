import Logo from "./logo"
import { BsTelephone } from "react-icons/bs";

export default function Header(){
    return(
        <header className=" text-sm flex flex-row justify-between items-center h-15 min-w-full bg-mist-950 absolute top-0 left-0 p-4">
            <Logo />
            <nav >
                <ul className="flex flex-row gap-10 p-2 text-gray-50">
                    <li>
                        Home
                    </li>
                    <li>
                        Sobre
                    </li>
                    <li>
                        FAQ
                    </li>
                    <li className="flex flex-row gap-1 ">
                        <BsTelephone
                        className=""/>
                        Contatos
                    </li>
                </ul>
            </nav>
        </header>
    )
}
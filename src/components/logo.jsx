import logo from "../app/logo.svg";
import Image from "next/image"
export default function Logo(){
    return(
        <div className="flex flex-row items-center gap-3">
            <Image
                src="https://github.com/luskahz.png"
                alt="logo"
                width={20}
                height={20}
                className="h-10 w-10 rounded-full object-contain"/>
                
            <h1 className="text-sm text-gray-50">
                Lucas Alves de Melo Lins
            </h1>
        </div>
    )
}
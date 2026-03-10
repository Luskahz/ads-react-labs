import Image from "next/image"

export default function CardUser(props){
    const {imagem, nome, preco} = props
    

    return(
        <div className="h-20 w-30 p-3 flex flex-row items-center rounded-2xl border border-gray-400">
            <Image
                            src={imagem}
                            alt={nome}
                            width={20}
                            height={20}
                            className="h-10 w-10 rounded-full object-contain"
                            />        
            
            <div className="flex flex-col">
                <h2 className="font-bold text-2xl">{nome}</h2>
                <p className="text-sm text-gray-500">{preco}</p>
            </div>
            
        </div>
    )
}
import Image from "next/image"

export default function CardUser(props) {
    const { imagem, nome, preco, subtitulo } = props


    return (
        <div className="w-60 h-70 p-3 flex flex-col rounded-2xl border border-gray-500">
            <div className="w-full h-full border-gray-500 border">
                <Image
                src={imagem}
                alt={nome}
                className="h-full w-full object-cover"
            />

            </div>


            <div className="flex flex-col pt-1">
                <h2 className="font-bold text-start">{nome}</h2>
                <h3 className="font-bold text-start  text-gray-500 ">{subtitulo}</h3>
                <p className="text-sm text-gray-500 ">{preco}</p>
            </div>
        </div>
    )
}
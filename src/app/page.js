import CardUser from "@/components/CardUser"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"

export default function Home() {
  return (

    <div className="flex flex-col">
      <Header />
      <div className="flex flex-row p-10 pt-20 gap-5 bg-gray-100">
        <Sidebar />
        <div className="gap-10">
          <h1 className="text-2xl font-bold">
            Home
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10  gap-2">
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />
            <CardUser 
            imagem="https://github.com/luskahz.png"
            nome= "teste"
            preco="100R$"
            />

            

          </div>
          
        </div>


      </div>
      <Footer />
    </div>
  )
}
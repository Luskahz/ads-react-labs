import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"

export default function Home(){
  return(
    
    <div className="flex flex-col  min-h-screen relative">
      <Header/>
      <div className="flex bg-gray-400 min-h-screen">
        <Sidebar/>
      </div>
      
      <Footer/>
    </div>
  )
}
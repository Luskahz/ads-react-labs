import CardUser from "@/components/CardUser"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"
import jeep1 from "@/app/jeep1.png"
import ColorCard from "@/components/ColorCard"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex flex-col md:flex-row p-10 pt-20 gap-5 bg-gray-200 flex-1">
        <Sidebar />

        <div className="gap-10">
          <h1 className="text-2xl font-bold">
            Home
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            <ColorCard/>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
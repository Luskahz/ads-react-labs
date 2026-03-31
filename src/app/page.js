"use client";
import LoadingGif from "./loading-gif.gif";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import CardUser from "@/components/CardUser";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      const response = await fetch("http://localhost:3333/user");
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setUsers(data.users);
      } else {
        const data = await response.json();
        console.log("Erro ao puxar os usuarios", data);
      }
    };
    getUsers();
    setIsLoading(false);
  }, []);

  return (
    <div className="flex flex-col min-h-screen ">
      <Header />

      <main className="flex flex-col md:flex-row p-10 pt-20 gap-5 bg-gray-200 flex-1 ">
        <Sidebar />

        <div className="gap-10">
          <h1 className="text-2xl font-bold">Home</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 relative">
            {isLoading ? (
              <img className="h-10 w-10 " src={LoadingGif.src} alt="loading" />
            ) : (
              users.map((user) => (
                <CardUser
                  key={user.id}
                  id={user.id}
                  avatar={user.avatar}
                  name={user.name}
                  email={user.email}
                  users={users}
                  setUsers={setUsers}
                />
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

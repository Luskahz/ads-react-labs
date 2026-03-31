import { useState } from "react";
import { FaTrashAlt, FaUserEdit } from "react-icons/fa";

export default function CardUser({ id, avatar, name, email, users, setUsers}) {
  const [modal, setModal] = useState(false);
  const [nameEditer, setNameEditer] = useState(name);
  const [avatarEditer, setAvatarEditer] = useState(avatar);
  const [emailEditer, setEmailEditer] = useState(email);

  const handleDelete = async () => {
    const response = await fetch(`http://localhost:3333/user/${id}`, {
      method: "DELETE",
    });
    const data = await response.json() || {};
    console.log(data)
    if (response.ok) {
      alert(`usuario deletado com sucess`);
      setUsers(prev => prev.filter(user => user.id !== id));
    } else {
      alert("Erro ao deletar usuario");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:3333/user/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: nameEditer,
        email: emailEditer,
        avatar: avatarEditer
      }),
    });
    if (response.ok) {
      const userUpdated = users.map( user => {
        
        if(user.id === id){
          return{
            ...user,
            name: nameEditer,
            email: emailEditer,
            avatar: avatarEditer
          }
        }
        return user;
      })
      setUsers(userUpdated)
      setModal(false)
      alert("user atualizado")
    } else {
      const data = await response.json();
      console.error("Erro ao editar usuario", data);
    }

    

  };

  return (
    <>
      <div className="w-[200px] flex flex-col border border-gray-300 rounded-lg">
        <img
          src={avatar}
          alt={name}
          className="w-[198px] h-[198px] rounded-lg object-cover"
        />

        <div className="flex flex-col justify-start gap-1.5 p-2.5 relative break-all">
          <FaTrashAlt
            className="w-5 h-5 absolute top-1 right-1 cursor-pointer"
            onClick={handleDelete}
          />
          <FaUserEdit
            className="w-5 h-5 absolute top-1 right-7 cursor-pointer"
            onClick={() => setModal(true)}
          />
          <h2 className="text-base font-bold">{name}</h2>
          <p className="text-sm text-gray-600">{email}</p>
        </div>
      </div>
      <div
        className={
          modal
            ? `fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4`
            : `hidden`
        }
      >
        <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-gray-200 ">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 ">
            <h2 className="text-xl font-bold text-gray-800">Editar usuário</h2>
            <button
              type="button"
              onClick={() => setModal(false)}
              className="text-gray-500 hover:text-gray-800 text-xl font-bold cursor-pointer"
            >
              ×
            </button>
          </div>

          <form
            className="flex flex-col gap-4 px-6 py-5"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="name"
                className="text-sm font-medium text-gray-700"
              >
                Nome
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={nameEditer}
                onChange={(e) => setNameEditer(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="avatar"
                className="text-sm font-medium text-gray-700"
              >
                Avatar
              </label>
              <input
                type="text"
                id="avatar"
                name="avatar"
                value={avatarEditer}
                onChange={(e) => setAvatarEditer(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={emailEditer}
                onChange={(e) => setEmailEditer(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-500"
              />
            </div>

            <div className="mt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModal(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 transition cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition cursor-pointer"
              >
                Editar
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

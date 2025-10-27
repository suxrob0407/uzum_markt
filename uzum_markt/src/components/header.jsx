import { useState } from "react";
import { FaRegHeart, FaShoppingCart, FaUser } from "react-icons/fa";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="w-full border-b border-gray-200">
      {/* TOP BAR */}
      <div className="h-10 bg-gray-100 flex items-center justify-between px-10 text-sm text-gray-600">
        <div className="flex gap-4">
          {/* Modal ochadigan button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="hover:underline cursor-pointer"
          >
            Toshkent
          </button>
          <a href="#">Topshirish punktlari</a>
        </div>
        <div className="flex gap-4">
          <a href="#">Sotuvchi bo'lish</a>
          <a href="#">Topshirish punktini ochish</a>
          <a href="#">Savol-javob</a>
          <a href="#">Buyurtmalarim</a>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="flex items-center justify-between px-10 py-4 bg-white">
        <div className="text-2xl font-bold text-purple-700">uzum market</div>
        <div className="flex flex-1 items-center gap-4 mx-6">
          <button className="bg-purple-100 text-purple-700 px-4 py-2 rounded text-sm">
            📂 Katalog
          </button>
          <input
            type="text"
            placeholder="Mahsulotlar va turkumlar izlash"
            className="flex-1 border border-gray-300 px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-6 text-sm text-gray-700">
          <div className="flex items-center gap-1 cursor-pointer">
            <FaUser />
            <span>Kirish</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            <FaRegHeart />
            <span>Saralangan</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            <FaShoppingCart />
            <span>Savat</span>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-100 flex  justify-center items-center ">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Shahar tanlang</h2>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full text-left hover:bg-gray-100 p-2 rounded"
                >
                  Toshkent
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full text-left hover:bg-gray-100 p-2 rounded"
                >
                  Samarqand
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full text-left hover:bg-gray-100 p-2 rounded"
                >
                  Buxoro
                </button>
              </li>
            </ul>

            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-4 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/*************************************
 * STARTER VERSION (con imágenes Unsplash)
 * - Sin useState ni lógica
 * - Galería en grid 3–4 columnas
 *************************************/

import { useState } from "react";

const PRODUCTS = [
  {
    id: "p1",
    name: "Teclado Mecánico",
    price: 59.99,
    category: "Periféricos",
    image: "/teclado.jpg",
  },
  {
    id: "p2",
    name: "Mouse Inalámbrico",
    price: 24.99,
    category: "Periféricos",
    image: "/mouse.jpg",
  },
  {
    id: "p3",
    name: "Monitor 27\"",
    price: 219.99,
    category: "Monitores",
    image: "/monitor.jpg",
  },
  {
    id: "p4",
    name: "Laptop 14\"",
    price: 899.0,
    category: "Laptops",
    image: "/laptop.jpg",
  },
  {
    id: "p5",
    name: "Base Refrigerante",
    price: 18.5,
    category: "Accesorios",
    image: "base.jpg",
  },
  {
    id: "p6",
    name: "Auriculares",
    price: 39.9,
    category: "Audio",
    image: "/auriculares.jpg",
  },
];

const CATEGORIES = [
  "Todas",
  "Periféricos",
  "Monitores",
  "Laptops",
  "Accesorios",
  "Audio",
];

export default function galleryAppStarter() {
  const [favorites, setfavorites] = useState(()=> new Set());

  const totalFavoritos = favorites.size;

  function toggleFavorite(id) {
    setfavorites((prev) =>{
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6">
      <div className="max-w-6xl mx-auto">
        <HeaderStarter totalFavoritos={totalFavoritos} />
        <Filters />
        <GalleryStarter 
        products = {PRODUCTS} 
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
}

function HeaderStarter({totalFavoritos}) {
  return (
    <header className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold">Galería de Productos (STARTER)</h1>
      <span className="text-sm bg-slate-200 rounded-full px-3 py-1">
        Favoritos: <b>{totalFavoritos}</b>
      </span>
    </header>
  );
}

function Filters() {
  return (
    <aside className="bg-white rounded-2xl shadow p-4 mb-6">
      <h2 className="font-semibold text-lg mb-3">Filtros</h2>
      <form className="grid gap-3 sm:grid-cols-3">
        <input
          className="border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 placeholder:text-slate-400
                      focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          placeholder="Buscar por nombre"
        />
        <input
          type="number"
          min={0}
          step="0.01"
          className="border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 placeholder:text-slate-400
                      focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          placeholder="Precio mínimo"
        />
        <select
          className="border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700
                      focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
        ></select>
      </form>
    </aside>
  );
}

function GalleryStarter({products, favorites, onToggleFavorite}) {
  return (
    <section>
      <ul className="list-none grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {
          products.map((p)=>(
            <li key={p.id}>
            <ProductCardStarter
            product = {p} 
            isFav={favorites.has(p.id)}
            onToggle = {()=>onToggleFavorite(p.id)}
            />
            </li>

          ))
        }
      </ul>

    </section>
  );
}

function ProductCardStarter({product,isFav,onToggle}) {

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={product.image} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-xs text-slate-500">{product.category}</p>
          </div>
          <span className="text-sm font-semibold">{product.price}</span>
        </div>
        {/* TODO: agregar useState y levantar estado */}
        <button
          className={`w-full rounded-lg px-3 py-2 text-sm border border-slate-200 bg-white
                      text-slate-700 hover:shadow focus:outline-none focus:ring-2 focus:ring-amber-400
                      
                      ${isFav ? "bg-yellow-100 border-yellow-300" : "bg-white"}
          `}
          onClick={onToggle}
        >
          ☆ Agregar a favoritos
        </button>
      </div>
    </div>
  );
}

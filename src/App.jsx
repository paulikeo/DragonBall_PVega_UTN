import { useState, useEffect } from 'react'
import { Contenedor } from "./components/Contenedor"
import { consultar } from "./api/api.js"
import { Tarjeta } from './components/Tarjeta.jsx'

function App() {
  // States
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [busqueda, setBusqueda] = useState("") // Estado para el buscador

  // Effect para cargar los datos
  useEffect(() => {
    async function cargar() {
      setLoading(true)
      const i = await consultar()
      setItems(i)
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
    cargar()
  }, [])

  if (loading) {
    return <p>Cargando....</p>
  }

  // Filtrado según la búsqueda
  const itemsFiltrados = items.filter(item =>
    item.name?.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div className="bg-gradient-to-b from-pink-300 to-pink-600 min-h-screen p-4">
      
      {/* Buscador */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar personaje..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full p-2 rounded shadow focus:outline-none"
        />
      </div>

      <Contenedor>
        {itemsFiltrados.length > 0 ? (
          itemsFiltrados.map((item) => <Tarjeta item={item} key={item?.id} />)
        ) : (
          <p>No se encontraron personajes</p>
        )}
      </Contenedor>
    </div>
  )
}

export default App

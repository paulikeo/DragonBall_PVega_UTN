export function Tarjeta({ item }) {
  return (
    <div
      className="flex flex-col items-center justify-between w-[220px] h-[360px] bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 hover:scale-120 border border-neutral-200 overflow-hidden transform"
    >
      {/* Nombre arriba */}
      <div className="w-full p-3 text-center bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-800">{item?.name}</h3>
      </div>

      {/* Imagen en el medio */}
      <div className="w-full h-[250px] flex items-center justify-center bg-gray-100">
        <img
          className="max-h-full max-w-full object-contain"
          src={item?.image}
          alt={item?.name}
        />
      </div>

      {/* Ki abajo */}
      <div className="w-full p-3 text-center bg-gray-50">
        <p className="text-sm text-gray-500">Ki: {item?.ki}</p>
      </div>
    </div>
  )
}




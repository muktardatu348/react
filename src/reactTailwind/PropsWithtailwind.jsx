function PropsWithtailwind({ product_image, name, desc, price }) {
  return (
    <div className="shadow-xl shadow-purple-900 hover:scale-105  mx-4 border-4 border-purple-900 hover:border-white transition duration-300 p-6 p-4 rounded-3xl p-4 m-4 w-80%">
      <div className="bg-gray-700 text-white my-2 h-20 rounded-lg">
        <img
          className="w-full h-full object-contain"
          src={product_image}
          alt={name}
        />
      </div>
      <h3 className="my-2 text-white">{name}</h3>
      <p className="text-white my-2 text-gray">{desc}</p>
      <h3 className="text-white my-2 font-bold">${price}</h3>

      <div className="shadow-md shadow-purple-400 hover:bg-purple-900  bg-gray-800 py-2 rounded px-2 text-center font-bold my-2 hover:bg-gray-400 hover:scale-102 transition duration-200">
        <button className="shadowtext-center text-white font-bold">Buy Now</button>
      </div>
    </div>
  );
}

export default PropsWithtailwind;

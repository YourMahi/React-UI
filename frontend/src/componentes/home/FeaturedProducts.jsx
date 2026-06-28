import img1 from "../../assets/products/img1.png";
import img2 from "../../assets/products/img2.jpg";
import img3 from "../../assets/products/img3.jpg";
import img4 from "../../assets/products/img4.png";
import img5 from "../../assets/products/img5.jpg";

function FeaturedProducts() {
  const products = [
    { id: 1, name: "Recurve Bow", price: "৳12,500", image: img1 },
    { id: 2, name: "Carbon Arrow", price: "৳450", image: img2 },
    { id: 3, name: "Target Board", price: "৳2,000", image: img3 },
    { id: 4, name: "Archery Glove", price: "৳850", image: img4 },
    { id: 5, name: "Bow String", price: "৳650", image: img5 },
  ];

  return (
    <section className="bg-[#0f1410] pt-10 pb-24 px-6">
      <h2 className="text-5xl font-bold text-center text-white mb-10">
        Featured Products
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-[#182018] rounded-2xl p-5 hover:-translate-y-2 transition duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover rounded-xl mb-5"
            />

            <h3 className="text-white text-xl font-bold">{product.name}</h3>

            <p className="text-yellow-400 text-lg font-bold mt-2">
              {product.price}
            </p>

            <button className="w-full mt-5 bg-yellow-500 text-black py-3 rounded-full font-bold hover:bg-yellow-400">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
import heroImg from "../../assets/heroImg.png";

function Hero() {
  return (
    <section className="bg-[#0f1410] flex items-center px-6 pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div>
          <p className="text-yellow-400 text-xl font-bold mb-4">
            Premium Archery Equipment
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Aim Better, <br /> Shoot Stronger
          </h1>

          <p className="text-gray-300 text-2xl mt-6 max-w-xl leading-relaxed">
            Find high quality bows, arrows, targets, gloves and archery
            accessories in Bangladesh.
          </p>

          <button className="mt-8 bg-yellow-500 text-black px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-400 transition">
            Explore Products
          </button>
        </div>

        <div className="hidden md:flex justify-center">
          <img
            src={heroImg}
            alt="Archery bow"
            className="w-[430px] rounded-3xl shadow-2xl hover:scale-105 transition duration-300"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
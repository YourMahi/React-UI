function Categories() {
  return (
    <section className="bg-[#101510] py-28 px-6">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white mb-14">
          Shop By Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          <div className="bg-[#182018] rounded-2xl p-10 text-center hover:bg-green-900 duration-300 cursor-pointer">
            <div className="text-6xl">🏹</div>
            <h3 className="text-white text-2xl font-bold mt-5">Bows</h3>
          </div>

          <div className="bg-[#182018] rounded-2xl p-10 text-center hover:bg-green-900 duration-300 cursor-pointer">
            <div className="text-6xl">🎯</div>
            <h3 className="text-white text-2xl font-bold mt-5">Arrows</h3>
          </div>

          <div className="bg-[#182018] rounded-2xl p-10 text-center hover:bg-green-900 duration-300 cursor-pointer">
            <div className="text-6xl">🎒</div>
            <h3 className="text-white text-2xl font-bold mt-5">Accessories</h3>
          </div>

          <div className="bg-[#182018] rounded-2xl p-10 text-center hover:bg-green-900 duration-300 cursor-pointer">
            <div className="text-6xl">🛡️</div>
            <h3 className="text-white text-2xl font-bold mt-5">Targets</h3>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Categories;
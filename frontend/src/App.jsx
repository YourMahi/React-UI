import { useState } from "react";

import Navbar from "./componentes/layout/Navbar.jsx";
import Hero from "./componentes/home/Hero.jsx";
import Categories from "./componentes/home/Categories.jsx";
import FeaturedProducts from "./componentes/home/FeaturedProducts.jsx";
import About from "./componentes/home/About.jsx";
import Contact from "./componentes/home/Contact.jsx";
import Footer from "./componentes/home/Footer.jsx";

function App() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddToCart() {
    setCartCount(cartCount + 1);
  }

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero />
      <Categories />
      <FeaturedProducts handleAddToCart={handleAddToCart} />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
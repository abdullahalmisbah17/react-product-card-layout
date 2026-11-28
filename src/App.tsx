import Header from "./layout/Header";
import Footer from "./layout/footer";
import ProductContainer from "./share/products/ProductContainer";
import Products from "./data/Products";
// import Container from "./layout/container";
// import Ul from "./layout/Ul";
// import Li from "./layout/Li";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <ProductContainer Data={Products} />
      </main>
      <Footer />
    </div>
  );
}

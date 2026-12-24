import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import ProductMaterials from "./pages/ProductMaterials";
import ProductMaterialDetails from "./pages/ProductMaterialDetails";
import ProductGradeDetails from "./pages/ProductGradeDetails";
import Materials from "./pages/Materials";
import MaterialProducts from "./pages/MaterialProducts";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productSlug" element={<ProductMaterials />} />
        <Route path="/products/:productSlug/materials" element={<ProductMaterials />} />
        <Route path="/products/:productSlug/:materialSlug" element={<ProductMaterialDetails />} />
        <Route path="/products/:productSlug/:materialSlug/:gradeSlug" element={<ProductGradeDetails />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/materials/:materialSlug" element={<MaterialProducts />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
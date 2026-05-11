import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import CartSidebar from "../components/CartSidebar";
import products from "../data/products";
import "../styles/style.css";

function Category() {
  const { categoryName } = useParams();
  const [searchTerm, setSearchTerm] = useState("");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(products.map((product) => product.category))];
    return cats;
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryName === "all" || product.category.toLowerCase() === categoryName.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categoryName]);

  return (
    <div>
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categories={categories}
        selectedCategory={categoryName === "all" ? "All" : categoryName}
        onCategoryChange={() => {}} // Not used in category page
      />
      <div className="category-header">
        <h1>{categoryName === "all" ? "All Products" : categoryName}</h1>
      </div>
      <ProductList products={filteredProducts} />
      <CartSidebar />
    </div>
  );
}

export default Category;
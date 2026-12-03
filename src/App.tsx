// import { useState } from "react";
// import Header from "./components/Header";
// import Banner from "./components/Banner";
// import SearchBar from "./components/SearchBar";
// import ProductList from "./components/ProductList";
// import CartPanel from "./components/CartPanel";
// import Footer from "./components/Footer";
// import { products } from "./data/products";
// import type { Product } from "./data/products";
// import { filterProducts, getCategories } from "./utils/product";
// import type { SortOrder } from "./utils/product";
// import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
// import type { CartItem } from "./utils/cart";
// import "./App.css";

// function App() {
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [keyword, setKeyword] = useState("");
//   const [category, setCategory] = useState("");
//   const [sort, setSort] = useState<SortOrder | "">("");
//   const [inStockOnly, setInStockOnly] = useState(false);
//   const [showCart, setShowCart] = useState(false);

//   const filteredByCriteria = filterProducts(products, {
//     keyword,
//     category: category || undefined,
//     sort: sort || undefined,
//   });

//   const visibleProducts = inStockOnly
//     ? filteredByCriteria.filter((p) => p.stock > 0)
//     : filteredByCriteria;

//   const handleAdd = (product: Product) => {
//     setCart((prev) => addToCart(prev, product));
//     setShowCart(true);
//   };

//   const handleChangeQuantity = (productId: number, quantity: number) => {
//     setCart((prev) => updateQuantity(prev, productId, quantity));
//   };

//   const handleRemove = (productId: number) => {
//     setCart((prev) => removeFromCart(prev, productId));
//   };

//   const handleClear = () => {
//     setCart([]);
//   };

//   return (
//     <>
//       <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(!showCart)} />
//       <main>
//         <Banner />
//         <SearchBar
//           keyword={keyword}
//           category={category}
//           sort={sort}
//           inStockOnly={inStockOnly}
//           categories={getCategories(products)}
//           onKeywordChange={setKeyword}
//           onCategoryChange={setCategory}
//           onSortChange={setSort}
//           onInStockOnlyChange={setInStockOnly}
//         />
//         <ProductList title="Sản phẩm" items={visibleProducts} onAdd={handleAdd} />
//       </main>
//       {showCart && (
//         <CartPanel
//           items={cart}
//           onChangeQuantity={handleChangeQuantity}
//           onRemove={handleRemove}
//           onClear={handleClear}
//           onClose={() => setShowCart(false)}
//         />
//       )}
//       <Footer />
//     </>
//   );
// }

// export default App;

import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;


import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    setLoading(true);
    getProductById(Number(id))
      .then((p) => setProduct(p))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-price detail-price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        <p>Còn lại: {product.stock} sản phẩm</p>
        {product.stock > 0 ? (
          <div className="detail-actions">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
            <button className="btn" onClick={handleBuy}>
              Mua ngay
            </button>
          </div>
        ) : (
          <span className="badge-out">Hết hàng</span>
        )}
      </div>
    </div>
  );
}

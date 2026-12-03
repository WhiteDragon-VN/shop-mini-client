import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, count, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="cart-empty-box">
          <div className="cart-empty-icon">🛒</div>
          <h2>Giỏ hàng đang trống</h2>
          <p>Bạn chưa chọn sản phẩm nào. Hãy khám phá thêm các sản phẩm của ShopMini nhé!</p>
          <Link to="/" className="btn">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-page-header">
        <div>
          <h2 className="section-title" style={{ marginBottom: 4 }}>
            Giỏ hàng của bạn
          </h2>
          <p className="cart-subtitle">Hiện có {count} sản phẩm trong giỏ</p>
        </div>

        <button className="btn-outline-danger" onClick={clear}>
          Xóa hết giỏ hàng
        </button>
      </div>

      <div className="cart-card">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  <div className="cart-product-info">
                    <Link to={`/products/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="cart-thumb"
                      />
                    </Link>
                    <div>
                      <Link
                        to={`/products/${product.id}`}
                        className="cart-product-name"
                      >
                        {product.name}
                      </Link>
                      <span className="cart-product-cat">{product.category}</span>
                    </div>
                  </div>
                </td>

                <td className="cart-price">{formatPrice(product.price)}</td>

                <td>
                  <div className="qty">
                    <button
                      onClick={() => changeQuantity(product.id, quantity - 1)}
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => changeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>
                  </div>
                </td>

                <td className="cart-subtotal">
                  {formatPrice(product.price * quantity)}
                </td>

                <td className="cart-remove-col">
                  <button
                    className="link-btn"
                    onClick={() => remove(product.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-summary">
        <Link to="/" className="continue-link">
          ← Tiếp tục mua sắm
        </Link>

        <div className="cart-summary-right">
          <div className="cart-total-box">
            <span>Tổng cộng ({count} sản phẩm):</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="btn" disabled>
            Đặt hàng (buổi 7)
          </button>
        </div>
      </div>
    </div>
  );
}
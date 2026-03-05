import "./cart.scss";
import { useCartStore } from "../../store/store";
import Loader from "../../components/Loader/Loader";

const CartPage = () => {
  const products = useCartStore((s) => s.products);
  const addCart = useCartStore((s) => s.addCart);
  const decrementCart = useCartStore((s) => s.decrementCart);
  const deleteCart = useCartStore((s) => s.deleteCart);
  const loading = useCartStore((s) => s.loading);

  const total = products.reduce((acc, rec) => acc + rec.count * rec.price, 0);

  if (loading) return <Loader />;

  return (
    <main>
      <section className="cart">
        <div className="container">

          <h2 className="cart-title">Your Cart</h2>

          {products.length === 0 && (
            <p className="cart-empty">Cart is empty</p>
          )}

          {products.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-left">
                <img src={item.image} alt="" className="cart-img" />
                <h3 className="cart-name">{item.title}</h3>
              </div>

              <div className="cart-item-right">
                <div className="cart-count">
                  <button onClick={() => addCart(item)}>+</button>
                  <span>{item.count}</span>
                  <button onClick={() => decrementCart(item)}>-</button>
                </div>

                <p className="cart-price">
                  ${(item.price * item.count).toFixed(2)}
                </p>

                <button
                  className="cart-delete"
                  onClick={() => deleteCart(item)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          {products.length > 0 && (
            <div className="cart-total">
              <span>Total:</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          )}

        </div>
      </section>
    </main>
  );
};

export default CartPage;
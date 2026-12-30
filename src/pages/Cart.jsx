import { Link } from 'react-router-dom';
function Cart({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeItem
}) {

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>My Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (

        <h2>Your cart is empty!</h2>

      ) : (

        <div>

          {cartItems.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>

                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>

                <br /><br />

                <button onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>

            </div>

          ))}

          <h2>Total: ₹{totalPrice}</h2>
          <Link to="/checkout">
  <button>Proceed to Checkout</button>
</Link>

        </div>

      )}

    </div>
  );
}

export default Cart;
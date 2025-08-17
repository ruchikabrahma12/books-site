const Cart = ({ cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ border: "2px solid #333", padding: "10px", margin: "10px" }}>
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="cart">
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{item.title} - ₹{item.price}</span>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;

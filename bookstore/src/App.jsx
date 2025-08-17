import { useState } from "react";
import BookList from "./components/BookList";
import Cart from "./components/Cart";
import { books } from "./books";


function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addToCart = (book) => {
    setCart([...cart, book]);
  };


  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
   <div className="App">
  <h1 className="header">My Online Bookstore</h1>
  <div style={{ textAlign: "center", marginBottom: "10px" }}>
  Cart Items: <span className="cart-badge" style={{ fontWeight: "bold", color: "#4caf50" }}>{cart.length}</span>
</div>
<Cart cartItems={cart} removeFromCart={removeFromCart} />
  <div style={{ textAlign: "center", margin: "20px 0" }}>
  <input
    type="text"
    placeholder="Search by title or author"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      padding: "8px 12px",
      width: "300px",
      borderRadius: "5px",
      border: "1px solid #ccc",
    }}
  />
</div>

  <BookList 
  addToCart={addToCart} 
  books={books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )}
  />
</div>

  );
}

export default App;

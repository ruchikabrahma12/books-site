const BookCard = ({ book, addToCart }) => {
  return (
    <div className="book-card" >
      <img src={book.image} alt={book.title} style={{ width: "100%", height: "250px", objectFit: "cover" }} />
      <h3>{book.title}</h3>
      <p>By {book.author}</p>
      <p>₹{book.price}</p>
      <button onClick={() => addToCart(book)}>Add to Cart</button>
    </div>
  );
};

export default BookCard;

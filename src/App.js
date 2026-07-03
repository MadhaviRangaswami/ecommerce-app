import apple from "./images/Apple1 pro16.webp";
import samsung from "./images/samsung.jpg";
import oneplus from "./images/samsung16.jpg";
import "./App.css";
import { useState } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  
  const products = [
    
  {
  id: 1,
  name: "iPhone 15",
  price: 79999,
  image: apple,
  category: "Apple",
},
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 69999,
    image: samsung,
    category: "Samsung",
  },
  {
    id: 3,
    name: "OnePlus 12",
    price: 59999,
    image: oneplus,
    category: "OnePlus",
  },
];
  

  const addToCart = (product) => {
  const existingItem = cartItems.find(
    (item) => item.id === product.id
  );

  if (existingItem) {
    setCartItems(
      cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCartItems([
      ...cartItems,
      { ...product, quantity: 1 }
    ]);
  }
};
  
  const clearCart = () => {
  setCartItems([]);
};

  const removeItem = (indexToRemove) => {
  setCartItems(
    cartItems.filter((_, index) => index !== indexToRemove)
  );
};
  const increaseQuantity = (id) => {
  setCartItems(
    cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (id) => {
  setCartItems(
    cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-4">
        <h2>🛒 My E-Commerce Store</h2>
        <h3>
  Cart: {
    cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    )
  }
</h3>
      </nav>
      <div className="container mt-3 text-center">
  <button
    className="btn btn-primary m-2"
    onClick={() => setCategory("All")}
  >
    All
  </button>

  <button
    className="btn btn-primary m-2"
    onClick={() => setCategory("Apple")}
  >
    Apple
  </button>

  <button
    className="btn btn-primary m-2"
    onClick={() => setCategory("Samsung")}
  >
    Samsung
  </button>

  <button
    className="btn btn-primary m-2"
    onClick={() => setCategory("OnePlus")}
  >
    OnePlus
  </button>

  <footer className="bg-dark text-white text-center p-3 mt-5">
  <p>© 2026 My E-Commerce Store | Built with React.js</p>
</footer>

</div>

      <div className="container mt-4">
  <input
    type="text"
    className="form-control"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

<div className="container mt-4">
  <div className="row">
    {products
      .filter((product) =>
  product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
)
.filter((product) =>
  category === "All"
    ? true
    : product.category === category
)

      .map((product) => (
        <div className="col-md-4 mb-4" key={product.id}>
          <ProductCard
            product={product}
            addToCart={() => addToCart(product)}
          />
        </div>
      ))}
  </div>
</div>
      <div className="cart-summary">
  <h2>Cart Summary</h2>

  <p>Total Items: {cartItems.reduce(
  (total, item) => total + item.quantity,
  0
)}</p>

  <p>
    Total Price: ₹
    {cartItems.reduce(
  (total, item) =>
    total + item.price * item.quantity,
  0
)}
  </p>

  <h3>Cart Items</h3>

<ul>
  {cartItems.map((item, index) => (
    <li key={index}>
      <button
  onClick={() => removeItem(index)}
  style={{ marginLeft: "10px", background: "red" }}
>
  Remove
</button>

  {item.name}

  <button
    onClick={() => decreaseQuantity(item.id)}
    style={{ marginLeft: "10px" }}
  >
    -
  </button>

  <span style={{ margin: "0 10px" }}>
    Qty: {item.quantity}
  </span>

  <button
    onClick={() => increaseQuantity(item.id)}
  >
    +
  </button>

  <span style={{ marginLeft: "10px" }}>
    ₹{item.price * item.quantity}
  </span>
</li>
  ))}
</ul>
  <button onClick={clearCart}>
  Clear Cart
</button>

  
</div>
    </div>
    
  );
}

export default App;
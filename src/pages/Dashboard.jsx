/*import React, { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("userData"));
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    window.location.reload(); // يعمل إعادة تحميل للصفحة ويرجعك على login
  };

  if (!user) return <p>Please login first...</p>;

  return (
    <div>
      <h1>Welcome, {user.userName}</h1>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>
      {user.role === "admin" ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
}

function AdminDashboard() {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleAddOrUpdate = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = newProduct;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, newProduct]);
    }

    setNewProduct({ name: "", price: "", image: "" });
  };

  const handleEdit = (index) => {
    setNewProduct(products[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input
        type="text"
        placeholder="Product Name"
        value={newProduct.name}
        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={newProduct.price}
        onChange={(e) =>
          setNewProduct({ ...newProduct, price: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Image URL"
        value={newProduct.image}
        onChange={(e) =>
          setNewProduct({ ...newProduct, image: e.target.value })
        }
      />
      <button onClick={handleAddOrUpdate}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {products.map((product, index) => (
          <li key={index}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />
            <p>
              {product.name} - ${product.price}
            </p>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserDashboard() {
  const [products] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  return (
    <div>
      <h2>User Dashboard</h2>
      {products.length === 0 ? (
        <p>No products available yet.</p>
      ) : (
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {products.map((product, index) => (
            <li
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
*/

import React, { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("userData"));
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    window.location.href = "/login";
  };

  if (!user) return <p>Please login first...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user.userName}</h1>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>
      {user.role === "admin" ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
}

function AdminDashboard() {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleAddOrUpdate = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = newProduct;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, newProduct]);
    }

    setNewProduct({ name: "", price: "", image: "" });
  };

  const handleEdit = (index) => {
    setNewProduct(products[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input
        type="text"
        placeholder="Product Name"
        value={newProduct.name}
        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={newProduct.price}
        onChange={(e) =>
          setNewProduct({ ...newProduct, price: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Image URL"
        value={newProduct.image}
        onChange={(e) =>
          setNewProduct({ ...newProduct, image: e.target.value })
        }
      />
      <button onClick={handleAddOrUpdate}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {products.map((product, index) => (
          <li key={index}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />
            <p>
              {product.name} - ${product.price}
            </p>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserDashboard() {
  const [products] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  return (
    <div>
      <h2>User Dashboard</h2>
      {products.length === 0 ? (
        <p>No products available yet.</p>
      ) : (
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {products.map((product, index) => (
            <li
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;

import React, { useContext, useState } from "react";
import AdminLayout from "./AdminLayout";
import { AdminContext } from "./AdminContext";
import { toast } from "react-toastify";
import "./AdminDashboard.css";
import "./Products.css";

export default function Products() {
  const { admin, logoutAdmin, products, addProduct, updateProduct, softDeleteProduct } =
    useContext(AdminContext);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [newProduct, setNewProduct] = useState({
    name: "", 
    category: "",
    price: "",
    active: true,
    image: [],
  });

  const [editingProductId, setEditingProductId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", category: "", price: "", image: [] });

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  const filteredProducts =
    categoryFilter === "All"
      ? products
      : products.filter((p) => p.category === categoryFilter);

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handleAddProduct = async () => {
  if (!newProduct.name?.trim()) {
    toast.error("Product name is required!");
    return;
  }

  if (!newProduct.category?.trim()) {
    toast.error("Category is required!");
    return;
  }

  if (!newProduct.price || isNaN(Number(newProduct.price)) || Number(newProduct.price) <= 0) {
    toast.error("Price must be a valid number greater than 0!");
    return;
  }

  if (!Array.isArray(newProduct.image) || newProduct.image.length === 0) {
    toast.error("At least one product image is required!");
    return;
  }

  const res = await addProduct({
    ...newProduct,
    price: Number(newProduct.price),
  });

  if (res.success) {
    toast.success("Product added successfully!");
    setNewProduct({ name: "", category: "", price: "", active: true, image: [] });
  } else {
    toast.error(res.message || "Failed to add product");
  }
};


  const handleEdit = (product) => {
    setEditingProductId(product.id);
    setEditForm({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image || [],
    });
  };

  const handleCancelEdit = () => {
    setEditingProductId(null);
    setEditForm({ name: "", category: "", price: "", image: [] });
  };

  const handleSaveEdit = async (id) => {
    const res = await updateProduct(id, {
      ...editForm,
      price: Number(editForm.price),
    });
    if (res.success) {
      toast.success("Product updated!");
      handleCancelEdit();
    } else {
      toast.error(res.message || "Update failed");
    }
  };

  const handleSoftDelete = async (id) => {
    const res = await softDeleteProduct(id);
    if (res.success) toast.success("Product marked as inactive!");
    else toast.error(res.message || "Failed to deactivate");
  };

  const handleActivate = async (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    const res = await updateProduct(id, { ...product, active: true });
    if (res.success) toast.success("Product activated!");
    else toast.error(res.message || "Activation failed");
  };

  return (
    <AdminLayout admin={admin} logoutAdmin={logoutAdmin}>
      <div className="product-management">
        <h2>Product Management</h2>

        <div className="filter-section">
          <label>Filter by Category:</label>
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All</option>
            {[...new Set(products.map((p) => p.category))].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="add-product">
          <input type="text" placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}/>
          <input type="text" placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}/>
          <input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}/>
          <input type="text" placeholder="Image URL" value={newProduct.image[0] || ""} onChange={(e) => setNewProduct({ ...newProduct, image: [e.target.value] })}/>
          <button type="button" onClick={handleAddProduct}>Add Product</button>
        </div>

        <table className="products-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((p, idx) => (
              <tr key={p.id}>
                <td>{indexOfFirst + idx + 1}</td>
                <td>
                  {p.image && p.image.length ? (
                    <img
                      src={p.image[0]}
                      alt={p.name}
                      style={{ width: "60px", height: "60px", objectFit: "cover" }}
                      onError={(e) => (e.target.src = "/placeholder.png")}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  {editingProductId === p.id ? (
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  ) : (
                    p.name
                  )}
                </td>
                <td>
                  {editingProductId === p.id ? (
                    <input
                      type="text"
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    />
                  ) : (
                    p.category
                  )}
                </td>
                <td>
                  {editingProductId === p.id ? (
                    <input
                      type="number"
                      value={editForm.price}
                      onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    />
                  ) : (
                    `₹${p.price}`
                  )}
                </td>
                <td>
                  <span className={`status-badge ${p.active ? "active" : "inactive"}`}>
                    {p.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>
                  {editingProductId === p.id ? (
                    <>
                      <button onClick={() => handleSaveEdit(p.id)}>Save</button>
                      <button onClick={handleCancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      {p.active ? (
                        <button onClick={() => handleSoftDelete(p.id)}>Deactivate</button>
                      ) : (
                        <button onClick={() => handleActivate(p.id)}>Activate</button>
                      )}
                      <button onClick={() => handleEdit(p)}>Edit</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

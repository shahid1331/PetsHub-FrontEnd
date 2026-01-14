export const getOrders = async () => {
  try {
    const res = await fetch("http://localhost:3001/orders");
    if (!res.ok) throw new Error("Failed to fetch orders");
    return res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const addOrder = async (orderData) => {
  try {
    const res = await fetch("http://localhost:3001/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) throw new Error("Failed to add order");
    return res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};

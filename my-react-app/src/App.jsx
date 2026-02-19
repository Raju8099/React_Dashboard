function App() {

  const totalUsers = 10;
  const totalProducts = 5;
  const totalOrders = 7;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>My Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        <div style={{ padding: "20px", border: "1px solid black" }}>
          <h3>Total Users</h3>
          <p>{totalUsers}</p>
        </div>

        <div style={{ padding: "20px", border: "1px solid black" }}>
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div style={{ padding: "20px", border: "1px solid black" }}>
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>

      </div>
    </div>
  );
}

export default App;


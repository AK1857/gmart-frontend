const Orders = ({ orders }) => {
    return (
        <div className="p-6">
        <h2 className="text-xl font-bold mb-4">My Orders</h2>
      
        {orders.map((order) => (
          <div key={order._id} className="bg-white p-4 rounded-lg shadow mb-4">
            <p>Total: ₹{order.totalAmount}</p>
            <p>Status: {order.status}</p>
          </div>
        ))}
      </div>
    );
    }

    export default Orders;

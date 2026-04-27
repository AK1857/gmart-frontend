const Cart=(cart)=>{
    return(
        <div className="p-6">
  <h2 className="text-xl font-bold mb-4">Your Cart</h2>

  {cart.items.map((item) => (
    <div key={item.productId} className="flex justify-between bg-white p-4 rounded-lg shadow mb-3">
      <span>{item.productId.name}</span>
      <span>Qty: {item.quantity}</span>
      <span>₹{item.priceAtTime}</span>
    </div>
  ))}

  <button
    onClick={() => alert("Order placed!")}
    className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg"
  >
    Place Order
  </button>
</div>
    )
}
export default Cart;
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-black text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-lg"><Link to="/">GMart</Link></h1>

      <div className="space-x-6">
        <Link to="/products" className="hover:text-gray-300">Products</Link>
        <Link to="/cart" className="hover:text-gray-300">Cart</Link>
        <Link to="/orders" className="hover:text-gray-300">Orders</Link>
      </div>
    </div>
  );
};

export default Navbar;
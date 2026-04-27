
const Login=()=>{
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

  <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
    <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

    <input
      type="email"
      placeholder="Email"
      className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition">
      Login
    </button>
  </div>
</div>
    );
}

export default Login;
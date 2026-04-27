const { useState, useEffect } = require("react");

const Porduct=()=>{


    const [products,setProducts]=useState([]);
    const[message,setMessage]=useState("");
    const getProducts= ()=>{
        fetch("http://localhost:3000/api/product/")
        .then((res)=>res.json())
        .then((data)=>{
            if(data.success){
                setMessage("Products fetched successfully");
            }
            console.log(">>>",data);
            setProducts(data.data);
        })
    }
    
    useEffect(()=>{
        getProducts();
    },[])
    const addToCart=(id)=>{}
    return(
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          
        {products.map((p) => (
          <div key={p._id} className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-gray-500">₹{p.price}</p>
      
            <button
              onClick={() => addToCart(p._id)}
              className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    )
}

export default Porduct;
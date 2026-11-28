import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import axios from "axios";

interface Product {
  _id: string;
  title: string;
  price: number;
  category: string;
  stock: number;
}

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get<Product[]>(
          "http://localhost:3000/api/products",
        );
        setProducts(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (id: string) => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/carts/${id}`,
        {
          quantity: 1,
        },
      );
      setCount((count) => count + 1);

      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <Navbar count={count} />
      <div>
        {products.map((product) => (
          <div key={product._id}>
            <h2>{product.title}</h2>
            <p>{product.price}</p>
            <p>{product.category}</p>
            <p>{product.stock}</p>
            <button
              onClick={() => {
                addToCart(product._id);
              }}
              className="mt-4 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;

import React, { useLayoutEffect, useReducer } from "react";
import { useParams } from "react-router-dom";
import { productItem } from "../store/useProductStore";

// State is the product itself (or null initially)
type ProductState = productItem | null;

// Action type
type Action = { type: "SET_PRODUCT"; payload: productItem } | { type: "CLEAR" };

// Reducer
const productReducer = (state: ProductState, action: Action): ProductState => {
  switch (action.type) {
    case "SET_PRODUCT":
      return action.payload; // ✅ return the product directly
    case "CLEAR":
      return null;
    default:
      return state;
  }
};

const Cart: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [product, dispatch] = useReducer(productReducer, null);

  const getProductDetail = async () => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (res.ok) {
        const data: productItem = await res.json();
        dispatch({ type: "SET_PRODUCT", payload: data });
      }
    } catch (err) {
      console.log(err);
    }
  };

  useLayoutEffect(() => {
    getProductDetail();
  }, [id]);

  return (
    <div className="p-5 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-1 gap-4">
      <div>
        {product ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full object-contain"
            style={{aspectRatio: 1 / .5}}
          />
        ) : (
          <p>Loading...</p>
        )}
      </div>

      <div>
        {product ? (
          <>
            <h1 className="text-xl font-semibold">{product.title}</h1>
            <p className="text-gray-700 my-2">{product.description}</p>
            <p className="text-red-500 font-bold">${product.price}</p>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default Cart;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import Rating from "./Rating";
import { addToCart } from "../features/Cart/CartSlice";

const Product = ({ product }) => {
  const dispatch = useDispatch();

  const [rating, setRating] = useState(product?.rating || 0);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product) return;

    if (product.stock <= 0) {
      toast.error("Product is out of stock");
      return;
    }

    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: Number(product.price),
        mrp: Number(product.mrp) || Number(product.price),
        image: product?.images?.[0]?.url,
        stock: Number(product.stock),
      })
    );

    toast.success("Added to cart");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden border border-slate-100 w-72">

      <Link
        to={`/product/${product?._id}`}
        className="block group"
      >
        {/* IMAGE */}
        <div className="h-52 overflow-hidden bg-gray-100">
          <img
            src={
              product?.images?.[0]?.url ||
              "/placeholder.png"
            }
            alt={product?.name}
            className="h-full w-full object-cover group-hover:scale-105 transition"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="p-4">

          <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
            {product?.name}
          </h3>

          <p className="text-sm text-gray-500 line-clamp-2">
            {product?.description}
          </p>

        </div>
      </Link>

      {/* BOTTOM */}
      <div className="px-4 pb-4 flex flex-col gap-2">

        {/* RATING */}
        <div className="flex items-center justify-between">

          <Rating
            value={rating}
            onRatingChange={(r) => setRating(r)}
          />

          <span className="text-sm text-gray-600">
            ({product?.numOfReviews || 0} reviews)
          </span>

        </div>

        {/* PRICE + CART */}
        <div className="flex items-center justify-between">

          <span className="text-lg font-bold text-green-600">
            ₹{product?.price}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={product?.stock <= 0}
            className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {product?.stock > 0
              ? "Add to cart"
              : "Out of stock"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default Product;
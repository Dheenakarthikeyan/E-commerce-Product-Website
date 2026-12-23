import React, { useEffect, useState } from "react";

import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import {
  MessageSquare,
  CalendarDays,
  Plus,
  Minus,
  ShoppingCart,
} from "lucide-react";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Rating from "../components/Rating";
import Loading from "../components/Loader";

import {
  getProductDetails,
  removeErrors,
} from "../features/product/productSlice";

import {
  addToCart,
} from "../features/Cart/CartSlice";

import {
  Calculater,
  formattedDate,
} from "../util/formatter";

const ProductDetails = () => {

  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ======================================================
  // PRODUCT & USER
  // ======================================================

  const {
    product,
    loading,
    error,
  } = useSelector(
    (state) => state.product
  );

  const { isAuthenticated } = useSelector(
    (state) => state.user
  );

  // ======================================================
  // STATE
  // ======================================================

  const [quantity, setQuantity] = useState(1);

  const [rating, setRating] = useState(0);

  const [useRating, setUserRating] =
    useState(0);

  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login to submit a review");
      navigate(`/login?redirect=/product/${id}`);
      return;
    }

    if (!useRating || useRating === 0) {
      toast.error("Please select a rating score");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a review comment");
      return;
    }

    try {
      setSubmittingReview(true);
      const { data } = await axios.put(
        "/api/v1/review",
        {
          rating: useRating,
          comment: comment.trim(),
          productId: id,
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        toast.success("Review submitted successfully!");
        setComment("");
        setUserRating(0);
        dispatch(getProductDetails(id));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  // ======================================================
  // GET PRODUCT
  // ======================================================

  useEffect(() => {

    dispatch(getProductDetails(id));

  }, [dispatch, id]);

  // ======================================================
  // SET RATING
  // ======================================================

  useEffect(() => {

    if (product?.rating) {

      setRating(
        Number(product.rating)
      );

    }

  }, [product]);

  // ======================================================
  // ERROR
  // ======================================================

  useEffect(() => {

    if (error) {

      toast.error(error);

      dispatch(removeErrors());

    }

  }, [error, dispatch]);

  // ======================================================
  // RESET QUANTITY WHEN PRODUCT CHANGES
  // ======================================================

  useEffect(() => {

    setQuantity(1);

  }, [product?._id]);

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {

    return (
      <h1 className="text-center mt-10">
        <Loading />
      </h1>
    );

  }

  // ======================================================
  // PRODUCT NOT FOUND
  // ======================================================

  if (!product) {

    return (
      <h1 className="text-center mt-10">
        No Product Found
      </h1>
    );

  }

  // ======================================================
  // PRICE
  // ======================================================

  const price =
    Number(product.price) || 0;

  const mrp =
    Number(product.mrp) || price;

  // ======================================================
  // STOCK
  // ======================================================

  const stock =
    Number(product.stock) || 0;

  // ======================================================
  // INCREASE
  // ======================================================

  const increaseQty = () => {

    if (quantity >= stock) {

      toast.error(
        `Only ${stock} items available`
      );

      return;
    }

    setQuantity((prev) => prev + 1);

  };

  // ======================================================
  // DECREASE
  // ======================================================

  const decreaseQty = () => {

    if (quantity <= 1) return;

    setQuantity((prev) => prev - 1);

  };

  // ======================================================
  // ADD TO CART
  // ======================================================

  const handleAddToCart = () => {

    if (stock <= 0) {

      toast.error(
        "Product is out of stock"
      );

      return;
    }

    dispatch(
      addToCart({
        _id: product._id,

        name: product.name,

        price: price,

        mrp: mrp,

        image:
          product.images?.[0]?.url ||
          "/placeholder.png",

        stock: stock,

        quantity: quantity,
      })
    );

    toast.success(
      `${quantity} item${quantity > 1 ? "s" : ""} added to cart`
    );

  };

  return (
    <>
      <Navigation />

      <div className="max-w-7xl mx-auto p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* ==================================================
              IMAGE
          ================================================== */}

          <div className="bg-gray-100 rounded-lg overflow-hidden shadow h-[480px]">

            <img
              src={
                product.images?.[0]?.url ||
                "/placeholder.png"
              }
              alt={product.name}
              className="w-full h-full object-cover"
            />

          </div>

          {/* ==================================================
              PRODUCT INFORMATION
          ================================================== */}

          <div>

            <h1 className="text-3xl font-bold mb-3">

              {product.name}

            </h1>

            {/* ==================================================
                RATING
            ================================================== */}

            <div className="flex items-center gap-2 mb-4">

              <Rating
                value={rating}
                onRatingChange={(r) =>
                  setRating(r)
                }
              />

              <span className="text-gray-600 text-sm">

                ({product.numOfReviews || 0} Reviews)

              </span>

            </div>

            {/* ==================================================
                PRICE
            ================================================== */}

            <div className="flex items-center gap-3 mb-5">

              <span className="text-2xl font-bold text-green-600">

                ₹{price}

              </span>

              <span className="line-through text-gray-400">

                ₹{mrp}

              </span>

              <span className="text-green-500 text-sm">

                {Calculater(price, mrp)}% OFF

              </span>

            </div>

            {/* ==================================================
                DESCRIPTION
            ================================================== */}

            <p className="text-gray-600 mb-5">

              {product.description}

            </p>

            {/* ==================================================
                STOCK
            ================================================== */}

            <p
              className={`font-semibold mb-5 ${
                stock > 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >

              {stock > 0
                ? `In Stock : ${stock}`
                : "Out of Stock"}

            </p>

            {/* ==================================================
                QUANTITY + ADD CART
            ================================================== */}

            {stock > 0 && (

              <div className="flex gap-6 items-center">

                {/* QUANTITY */}

                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">

                  <button
                    onClick={decreaseQty}
                    disabled={quantity <= 1}
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center"
                  >

                    <Minus size={18} />

                  </button>

                  <span className="w-14 text-center font-semibold">

                    {quantity}

                  </span>

                  <button
                    onClick={increaseQty}
                    disabled={quantity >= stock}
                    className="w-12 h-12 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center"
                  >

                    <Plus size={18} />

                  </button>

                </div>

                {/* ADD CART */}

                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >

                  <ShoppingCart size={20} />

                  Add to Cart

                </button>

              </div>

            )}

            {/* ==================================================
                REVIEW FORM
            ================================================== */}

            <form onSubmit={handleReviewSubmit} className="max-w-2xl mt-10 bg-white shadow-lg rounded-xl p-6 border">

              <div className="flex items-center gap-2 mb-5">

                <MessageSquare
                  size={22}
                  className="text-blue-600"
                />

                <h3 className="text-2xl font-semibold">

                  Share Your Feedback

                </h3>

              </div>

              <div className="mb-5">

                <label className="block text-gray-700 font-medium mb-2">

                  Rating

                </label>

                <Rating
                  value={useRating}
                  disable={false}
                  onRatingChange={(r) =>
                    setUserRating(r)
                  }
                />

              </div>

              <div className="mb-5">

                <label className="block text-gray-700 font-medium mb-2">

                  Review

                </label>

                <textarea
                  rows={5}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write your experience with this product..."
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                />

              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full bg-blue-600 disabled:opacity-50 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >

                {submittingReview ? "Posting Review..." : "Post Review"}

              </button>

            </form>

          </div>

        </div>

        {/* ==================================================
            CUSTOMER REVIEWS
        ================================================== */}

        <section className="mt-12">

          <h2 className="text-3xl font-bold text-center mb-8">

            Customer Reviews

          </h2>

          {product.reviews?.length > 0 ? (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {product.reviews.map(
                (review) => (

                  <div
                    key={review._id}
                    className="bg-white rounded-2xl border shadow-lg p-6"
                  >

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-4">

                        <img
                          src={
                            review.avatar ||
                            "/placeholder-user.png"
                          }
                          alt={review.name}
                          className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>

                          <h3 className="text-lg font-semibold">

                            {review.name}

                          </h3>

                          <Rating
                            value={review.rating}
                            disable={true}
                          />

                        </div>

                      </div>

                      <div className="flex items-center gap-2 text-gray-500 text-sm">

                        <CalendarDays size={16} />

                        <span>

                          {formattedDate(
                            review.createdAt
                          )}

                        </span>

                      </div>

                    </div>

                    <p className="mt-5 text-gray-600 border-t pt-4">

                      {review.comment}

                    </p>

                  </div>

                )
              )}

            </div>

          ) : (

            <div className="bg-gray-100 rounded-xl p-10 text-center">

              <h3 className="text-xl font-semibold text-gray-600">

                No Reviews Yet

              </h3>

              <p className="text-gray-500 mt-2">

                Be the first customer to review this product.

              </p>

            </div>

          )}

        </section>

      </div>

      <Footer />
    </>
  );
};

export default ProductDetails;
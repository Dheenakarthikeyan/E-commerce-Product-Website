import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Toaster } from "react-hot-toast";

// Pages
import Home from "./page/Home";
import About from "./page/About";
import Contact from "./page/Contact";
import ProductDetails from "./page/ProductDetails";
import Products from "./page/Products";
import Cart from "./Cart/Cart";
import NotFound from "./page/NotFound";

// User
import Login from "./User/Login";
import Register from "./User/Register";
import Profile from "./User/Profile";
import UpdateProfile from "./User/UpdateProfile";
import UpdatePassword from "./User/UpdatePassword";
import ForgotPassword from "./User/ForgotPassword";
import ResetPassword from "./User/ResetPassword";

// Checkout & Orders
import Shipping from "./Cart/Shipping";
import ConfirmOrder from "./Cart/ConfirmOrder";
import Payment from "./Cart/Payment";
import OrderSuccess from "./Cart/OrderSuccess";
import MyOrders from "./Cart/MyOrders";
import OrderDetails from "./Cart/OrderDetails";

// Admin Components & Pages
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import ProductList from "./admin/ProductList";
import NewProduct from "./admin/NewProduct";
import UpdateProduct from "./admin/UpdateProduct";
import UserList from "./admin/UserList";
import OrderList from "./admin/OrderList";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

// Redux
import { loadUser } from "./features/User/userSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
      />

      <BrowserRouter>
        <Routes>

          {/* ================= HOME ================= */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* ================= PRODUCTS ================= */}

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/products/:keyword"
            element={<Products />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* ================= USER PUBLIC ================= */}

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/password/forget"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset/:token"
            element={<ResetPassword />}
          />

          {/* ================= USER PROTECTED ================= */}

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile/update"
            element={
              <ProtectedRoute>
                <UpdateProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/password/update"
            element={
              <ProtectedRoute>
                <UpdatePassword />
              </ProtectedRoute>
            }
          />

          {/* ================= OTHER PAGES ================= */}

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/about-us"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* ================= CART ================= */}

          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* ================= CHECKOUT & ORDERS PROTECTED ================= */}

          <Route
            path="/shipping"
            element={
              <ProtectedRoute>
                <Shipping />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order/confirm"
            element={
              <ProtectedRoute>
                <ConfirmOrder />
              </ProtectedRoute>
            }
          />

          <Route
            path="/process/payment"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order/success/:id"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />

          {/* ================= ADMIN PORTAL ================= */}

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="product/new" element={<NewProduct />} />
            <Route path="product/:id" element={<UpdateProduct />} />
            <Route path="users" element={<UserList />} />
            <Route path="orders" element={<OrderList />} />
          </Route>

          {/* ================= 404 NOT FOUND ================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

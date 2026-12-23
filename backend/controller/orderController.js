import Order from "../model/orderModel.js";
import Product from "../model/productModel.js";
import HandleError from "../helper/hadleError.js";

// =====================================================
// CREATE NEW ORDER
// =====================================================

export const createNewOrder = async (req, res, next) => {
  try {
    console.log("USER:", req?.user);

    const {
      shippingAddress,
      orderItems,
      paymentInfo,
      itemPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = req.body;

    // Check user
    if (!req.user?._id) {
      return next(
        new HandleError("User not authenticated", 401)
      );
    }

    // Check shipping address
    if (!shippingAddress) {
      return next(
        new HandleError(
          "Shipping address is required",
          400
        )
      );
    }

    // Check cart
    if (!orderItems || orderItems.length === 0) {
      return next(
        new HandleError(
          "Order items are required",
          400
        )
      );
    }

    // ==============================================
    // CHECK PRODUCT AND STOCK
    // ==============================================

    for (const item of orderItems) {
      const product = await Product.findById(
        item.product
      );

      if (!product) {
        return next(
          new HandleError(
            `Product not found: ${item.name}`,
            404
          )
        );
      }

      if (product.stock < item.quantity) {
        return next(
          new HandleError(
            `${product.name} is out of stock`,
            400
          )
        );
      }
    }

    // ==============================================
    // CREATE ORDER
    // ==============================================

    const order = await Order.create({
      shippingAddress,

      orderItems,

      paymentInfo: {
        id: paymentInfo?.id || "",
        status: paymentInfo?.status || "pending",
      },

      itemPrice: Number(itemPrice),
      taxPrice: Number(taxPrice),
      shippingPrice: Number(shippingPrice),
      totalPrice: Number(totalPrice),

      paidAt:
        paymentInfo?.status === "paid"
          ? Date.now()
          : null,

      user: req.user._id,
    });

    // ==============================================
    // REDUCE STOCK
    // ==============================================

    for (const item of orderItems) {
      await updateQuantity(
        item.product,
        item.quantity
      );
    }

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET SINGLE ORDER
// =====================================================

export const getOrderDetails = async (
  req,
  res,
  next
) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate(
        "orderItems.product",
        "name price image"
      );

    if (!order) {
      return next(
        new HandleError(
          "Order not found",
          404
        )
      );
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET ALL ORDERS - ADMIN
// =====================================================

export const getAllOrders = async (
  req,
  res,
  next
) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate(
        "orderItems.product",
        "name price image"
      )
      .sort({
        createdAt: -1,
      });

    if (!orders || orders.length === 0) {
      return next(
        new HandleError(
          "No orders found",
          404
        )
      );
    }

    // Calculate total amount
    const totalAmount = orders.reduce(
      (total, order) => {
        return total + order.totalPrice;
      },
      0
    );

    res.status(200).json({
      success: true,
      count: orders.length,
      totalAmount,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET MY ORDERS
// =====================================================

export const myOrders = async (
  req,
  res,
  next
) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate(
        "orderItems.product",
        "name price image"
      )
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// DELETE ORDER - ADMIN
// =====================================================

export const deleteOrder = async (
  req,
  res,
  next
) => {
  try {
    const order = await Order.findById(
      req.params.id
    );

    if (!order) {
      return next(
        new HandleError(
          "Order not found",
          404
        )
      );
    }

    // Only delivered order can be deleted
    if (order.orderStatus !== "Delivered") {
      return next(
        new HandleError(
          "Order must be delivered before deletion",
          400
        )
      );
    }

    await order.deleteOne();

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// UPDATE ORDER STATUS - ADMIN
// =====================================================

export const updateOrderStatus = async (
  req,
  res,
  next
) => {
  try {
    const order = await Order.findById(
      req.params.id
    );

    if (!order) {
      return next(
        new HandleError(
          "Order not found",
          404
        )
      );
    }

    const newStatus = req.body.status;

    // Allowed status
    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
    ];

    if (!allowedStatuses.includes(newStatus)) {
      return next(
        new HandleError(
          "Invalid order status",
          400
        )
      );
    }

    // Already delivered
    if (order.orderStatus === "Delivered") {
      return next(
        new HandleError(
          "This order is already delivered",
          400
        )
      );
    }

    // ==============================================
    // DELIVERED
    // ==============================================

    if (newStatus === "Delivered") {
      order.deliveredAt = Date.now();
    }

    // Update status
    order.orderStatus = newStatus;

    await order.save({
      validateBeforeSave: false,
    });

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// UPDATE PRODUCT STOCK
// =====================================================

async function updateQuantity(
  id,
  quantity
) {
  const product = await Product.findById(id);

  if (!product) {
    throw new Error(
      "Product not found"
    );
  }

  product.stock -= quantity;

  if (product.stock < 0) {
    product.stock = 0;
  }

  await product.save({
    validateBeforeSave: false,
  });
}
import { supabase } from "../config/supabase.js";

/* =========================
   CREATE ORDER
========================= */
export const createOrder = async (req, res) => {
  const { product_name, quantity, price, customerId } = req.body;

  try {
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          product_name,
          quantity,
          price,
          customer_id: customerId
        }
      ])
      .select();

    if (error) {
      // foreign key violation (invalid customerId)
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    return res.status(201).json({
      message: "Order created successfully",
      data
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET CUSTOMER ORDERS
========================= */
export const getCustomerOrders = async (req, res) => {
  const { customerId } = req.params;

  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("customer_id", customerId);

    if (error) {
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* =========================
   UPDATE ORDER
========================= */
export const updateOrder = async (req, res) => {
  const { orderId } = req.params;
  const { quantity, price, order_status } = req.body;

  try {
    const { data, error } = await supabase
      .from("orders")
      .update({ quantity, price, order_status })
      .eq("id", orderId)
      .select();

    if (error || data.length === 0) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    return res.status(200).json({
      message: "Order updated successfully",
      data
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* =========================
   DELETE ORDER
========================= */
export const deleteOrder = async (req, res) => {
  const { orderId } = req.params;

  try {
    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", orderId);

    if (error) {
      return res.status(400).json({
        message: "Invalid order ID"
      });
    }

    return res.status(200).json({
      message: "Order deleted successfully"
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

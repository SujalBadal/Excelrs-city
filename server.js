require("dotenv").config(); // load env variables

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

/* MongoDB Atlas connection */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Atlas connected"))
.catch(err => console.log(err));

/* Schema */
const orderSchema = new mongoose.Schema({
  item: String,
  quantity: String,
  shop: String
});

const Order = mongoose.model("Order", orderSchema);

/* POST - create order */
app.post("/order", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({
      message: "Order stored successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* GET - fetch all orders */
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
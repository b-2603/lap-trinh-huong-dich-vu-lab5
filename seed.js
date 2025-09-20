const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");
const Supplier = require("./models/Supplier");

// Kết nối MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for seeding..."))
  .catch((err) => console.error("MongoDB connection error:", err));

// Dữ liệu mẫu
const suppliers = [
  { name: "Công ty A", address: "Hà Nội", phone: "0123456789" },
  { name: "Công ty B", address: "TP. HCM", phone: "0987654321" }
];

const products = [
  { name: "Sản phẩm 1", quantity: 100, price: 20000 },
  { name: "Sản phẩm 2", quantity: 50, price: 50000 }
];

// Hàm chạy seeding
const seedData = async () => {
  try {
    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    // Thêm Supplier trước
    const createdSuppliers = await Supplier.insertMany(suppliers);

    // Gán supplierId vào product
    products[0].supplier = createdSuppliers[0]._id;
    products[1].supplier = createdSuppliers[1]._id;

    await Product.insertMany(products);

    console.log("Seeding completed ✅");
    process.exit();
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedData();

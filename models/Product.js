const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  address: String,
  phone: String,
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' }
});

module.exports = mongoose.model('Product', productSchema);

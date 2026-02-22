import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    size: { type: String },
    price: { type: Number, required: true },
  }],
  total: { type: Number, required: true },
  status: { type: String, default: 'Order Placed', enum: ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'] },
  paymentMethod: { type: String, required: true },
  shippingAddress: {
    name: String,
    address: String,
    city: String,
    phone: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
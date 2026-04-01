const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { HfInference } = require('@huggingface/inference');
require('dotenv').config();

const hf = new HfInference(process.env.HF_TOKEN);

const app = express();
app.use(cors());
app.use(express.json());

// ==========================================
// 🧱 DATABASE SCHEMAS (MongoDB / Mongoose)
// ==========================================
const MONGO_URI = process.env.MONGO_URI || '';

if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB connected successfully.'))
    .catch(err => console.error('❌ MongoDB connection error:', err));
} else {
  console.log('⚠️  MongoDB URI not provided. Running in Prototype mode (DB queries bypassed).');
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed in prod
  role: { type: String, enum: ['customer', 'owner'], default: 'customer' },
  companyName: String, // Only for "owner" role
  wishlist: [String],
  tryOnHistory: [String]
});
const User = mongoose.model('User', userSchema);

const productSchema = new mongoose.Schema({
  name: String, 
  price: Number, 
  sizes: [String], 
  images: [String], 
  category: String
});
const Product = mongoose.model('Product', productSchema);

const tryOnSchema = new mongoose.Schema({
  userId: String, 
  imageUrl: String, 
  selectedProduct: String, 
  height: Number, 
  weight: Number, 
  resultImage: String, 
  suggestions: [String]
});
const TryOn = mongoose.model('TryOn', tryOnSchema);

// ==========================================
// 🛡️ MIDDLEWARE & CONFIG
// ==========================================
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer Config for Temporary Image Handling
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_fashion_key';

// ==========================================
// 🚀 API ROUTES
// ==========================================

// --- AUTH SYSTEM ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, companyName } = req.body;
    const user = new User({ name, email, password, role, companyName });
    // await user.save(); // Uncomment when MongoDB is actively running
    
    const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: "Registration successful", user: { name, role, companyName }, token });
  } catch(err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// --- TRY-ON ENGINE INTEGRATION ---
app.post('/api/tryon', upload.single('image'), async (req, res) => {
  try {
    const { height, weight, productId } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "User Image required for Try-On" });

    console.log(`[Express API] Received Try-On Request -> Height: ${height}cm, Weight: ${weight}kg`);

    // 1. Core Size Recommendation Algorithm
    function getSize(h, w) {
      if (w < 60) return "S";
      if (w < 75) return "M";
      return "L";
    }
    const recommendedSize = getSize(Number(height), Number(weight));

    // 2. Open Source AI Integration (via Python FastAPI Microservice)
    let aiImageBase64 = null;
    try {
      console.log("[Express API] Sending image to Python AI Microservice...");
      const FormData = require('form-data');
      const formData = new FormData();
      // Using fs to read the uploaded disk file since we use diskStorage multer
      formData.append("file", fs.createReadStream(file.path), file.originalname);

      const response = await axios.post(
        "http://localhost:8000/microservice/vton",
        formData,
        {
          headers: formData.getHeaders(),
        }
      );
      
      aiImageBase64 = `data:image/png;base64,${response.data.image}`;
      console.log("✅ AI Image generated successfully via Microservice!");
    } catch (error) {
      console.error("[Express API] AI processing failed:", error.message);
      res.status(500).json({ error: "AI processing failed" });
      return;
    } finally {
      // 3. Strict Privacy: Delete user image IMMEDIATELY after AI processes it
      fs.unlink(file.path, (err) => {
        if (err) console.error("Error deleting file:", err);
        else console.log("🔒 [Privacy] Image automatically purged from Express temporary storage.");
      });
    }

    // 4. Respond with composite data mapping
    res.json({
      success: true,
      image: aiImageBase64,
      size: recommendedSize,
      suggestions: [ 
        "Style matched the visual mood.", 
        "Fit analysis applied virtually." 
      ]
    });

  } catch(err) {
    res.status(500).json({ error: "Try-On Service Failed" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 [Express] Try On Me Backend SaaS Server running on http://localhost:${PORT}`));

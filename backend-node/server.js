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

    // 2. Strict Category Validation for Privacy
    const blockedKeywords = ['innerwear', 'bra', 'lingerie', 'panties'];
    const isBlocked = blockedKeywords.some(kw => (req.body.productId || '').toLowerCase().includes(kw));
    if (isBlocked) {
       fs.unlink(file.path, () => {});
       return res.status(403).json({ success: false, error: "Innerwear Try-On is strictly disabled for privacy reasons." });
    }

    // 3. Open Source AI Integration: Native HuggingFace InstructPix2Pix
    let aiImageBase64 = null;
    try {
      console.log("[Express API] Sending image to HuggingFace Node API...");
      
      const { HfInference } = require('@huggingface/inference');
      const hf = new HfInference(process.env.HF_TOKEN); // Empty token will use public unauthenticated limit
      
      const fileBuffer = await fs.promises.readFile(file.path);
      const blob = await hf.imageToImage({
        model: 'stabilityai/stable-diffusion-xl-base-1.0',
        inputs: fileBuffer,
        parameters: {
          prompt: `High fashion photography, photorealistic person wearing exactly ${req.body.productId || 'a stylish garment'}, exact face and body matching original photo but wearing new outfit, highly detailed, 8k resolution, studio lighting`,
          negative_prompt: "ugly, disfigured, low quality, cartoon, mutating body parts",
          strength: 0.85 // Strength determines how much to change the original image
        }
      });
      
      const buffer = Buffer.from(await blob.arrayBuffer());
      aiImageBase64 = `data:image/jpeg;base64,${buffer.toString('base64')}`;
      console.log("✅ AI Image generated successfully via HF Node!");
    } catch (error) {
      console.error("[Express API] AI processing failed:", error.message);
      res.status(500).json({ success: false, error: "AI processing failed. Check your API permissions or pipeline." });
      return;
    } finally {
      // 4. Strict Privacy: Delete user image IMMEDIATELY after AI processes it
      fs.unlink(file.path, (err) => {
        if (err) console.error("Error deleting file:", err);
        else console.log("🔒 [Privacy] Image automatically purged from Express temporary storage.");
      });
    }

    // 5. Respond with composite data mapping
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

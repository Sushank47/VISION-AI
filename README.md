# 🧠 Vision AI Studio

Vision AI Studio is an enterprise-grade, high-fidelity visual intelligence dashboard built with Next.js 15, TensorFlow, and Azure AI Cognitive Services. It offers real-time object localization, classification, semantic labeling, Deep OCR text extraction, exact color palette quantization, and content safety moderation.

---

## ✨ Features

- **🌐 Live Azure AI Integration**: Uses your Azure Cognitive Services endpoint to dynamically analyze uploaded images for tags, text, faces, and localized objects with real-world precision.
- **🧠 Local TensorFlow.js Engine**: Performs local model inference (COCO-SSD) to handle offline classification and fallbacks gracefully.
- **🏋️ Custom Dataset Training**: Place Excel/CSV features or categorised image folders (like the *Pistachio Image Dataset*) into the `dataset/` folder and train a custom CNN classifier using `python3 app.py`.
- **🔍 Face & Expression Tracking**: Identifies human subject coordinates, emotion likelihoods, and presence of headwear. Dynamically warns `no face has found` when zero human subjects exist.
- **🎨 Sharp Color Quantization**: Extracts mathematically exact dominant color swatches directly from raw pixel buffers without browser cache bias.
- **🛡️ SafeSearch & Cybersecurity Grid**: Evaluates images across 6 safety dimensions, including a custom cybersecurity threat layer.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React, Lucide Icons
- **Backend APIs**: Next.js Serverless Routes, TensorFlow.js Node, Sharp Image Buffer Processor
- **Training Engine**: Python 3, TensorFlow 2 / Keras, Pandas, Pillow (PIL)

---

## 🚀 Setup & Execution

### 1. Configure Credentials
Create a `.env.local` file in the root directory and add your API keys:
```env
# Azure Cognitive Services (Vision API)
VISION_KEY=your_azure_subscription_key
VISION_ENDPOINT=https://your_azure_endpoint.cognitiveservices.azure.com/

# Fallbacks (Optional)
GOOGLE_CLOUD_API_KEY=your_google_cloud_key
GEMINI_API_KEY=your_gemini_api_key
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to upload and inspect images.

---

## 📊 Local Model Training

You can train custom classification models on your own datasets directly in the terminal:

1. Paste your dataset (e.g., CSV, Excel, or subfolders of categorized images) inside the **[`dataset/`](file:///Users/sushank's%20macbook/Desktop/VISION%20AI/dataset/)** directory.
2. Run the dynamic Python training script:
   ```bash
   python3 app.py [epochs]
   ```
   *Example:* `python3 app.py 15` will train a Keras convolutional neural network (CNN) for 15 epochs, clean corrupted samples automatically, output the actual validation accuracy, and save metrics to `models/trained_vision_model.json`.

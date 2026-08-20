# KisanVaani: AI for Farmers 🌾

KisanVaani is an AI-powered Web App built to address the lack of timely agricultural advisory for small and marginal farmers in India. It empowers farmers by allowing them to upload images of their diseased crops and get instant, highly accurate diagnosis and treatment advice in their native regional language.

## 🚀 Features
- **Multimodal AI Diagnosis**: Upload a picture of a crop and get a detailed analysis powered by Gemini 1.5 Flash.
- **Multilingual Support**: Supports English, Hindi, Marathi, Tamil, and Telugu (and easily expandable). 
- **Voice/Text Additional Context**: Farmers can provide additional text (or voice-to-text natively via phone keyboard) for symptoms.
- **Mobile First Design**: The UI is optimized for low-end smartphones.

## 🛠 Tech Stack
- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless)
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Icons**: Lucide React

## 💻 Local Run Instructions

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

### 2. Setup
Navigate to the project directory:
```bash
# If you are not in the directory already
cd "Project 2"

# Install dependencies
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Gemini API Key:
```bash
GEMINI_API_KEY="your-api-key-here"
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🌱 Impact and Scalability (Hackathon Context)
* **Accessibility**: By breaking the language barrier, we democratize access to expert agronomy.
* **Scalability**: Next.js deployed on Vercel scales infinitely. Gemini API provides low-latency multimodal analysis without needing heavy local ML models.
* **Future Work**: Integration with WhatsApp via Twilio, enabling farmers to just send a photo on WhatsApp and get audio replies.

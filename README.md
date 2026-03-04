# AI Image Detector

A full-stack AI SaaS web app that classifies uploaded images as **AI Generated** or **Real Image** using a TensorFlow model.

## Tech Stack

- Frontend: Next.js 14, TailwindCSS, Framer Motion, Axios
- Backend: FastAPI, TensorFlow, Pillow, NumPy, Uvicorn
- Model: `model/ai_detector.h5`

## Project Structure

```text
ai-image-detector/
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── animations/
│   │   │   ├── FadeIn.jsx
│   │   │   ├── FloatingParticles.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ScaleHover.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   └── Navbar.jsx
│   │   ├── prediction/
│   │   │   ├── ConfidenceBar.jsx
│   │   │   ├── PredictButton.jsx
│   │   │   ├── PredictionBadge.jsx
│   │   │   └── ResultCard.jsx
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Container.jsx
│   │   │   └── GradientBackground.jsx
│   │   └── upload/
│   │       ├── DragDropUpload.jsx
│   │       ├── ImagePreview.jsx
│   │       └── UploadArea.jsx
│   ├── services/
│   │   └── api.js
│   ├── .env.example
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
├── backend/
│   ├── ml/
│   │   ├── model_loader.py
│   │   ├── predictor.py
│   │   └── preprocessing.py
│   ├── routes/
│   │   └── predict.py
│   ├── schemas/
│   │   └── prediction_schema.py
│   ├── main.py
│   └── requirements.txt
├── model/
│   └── ai_detector.h5   # you place this file
├── .gitignore
└── README.md
```

## Backend API

### `POST /predict`

- Input: multipart form-data with field name `file`
- Pipeline:
  1. Resize image to `224x224`
  2. Normalize pixel values to `[0, 1]`
  3. Convert to NumPy tensor
  4. Load `ai_detector.h5`
  5. Run TensorFlow prediction
  6. Return class + confidence

Example response:

```json
{
  "prediction": "AI Generated",
  "confidence": 0.91
}
```

## Local Run

### 1) Upload model file

Place your model here before running backend:

```text
ai-image-detector/model/ai_detector.h5
```

### 2) Run backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend URL: `http://localhost:8000`

### 3) Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:3000`

## Environment Variable (Frontend)

Copy `.env.example` to `.env.local` if needed:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Deployment

### Frontend on Vercel

1. Push project to GitHub.
2. Import the repo in Vercel.
3. Set root directory to `frontend`.
4. Add env variable:
   - `NEXT_PUBLIC_API_URL=https://<your-backend-url>`
5. Deploy.

### Backend on Render (or Railway)

1. Push project to GitHub.
2. Create a web service with root directory `backend`.
3. Build command:
   - `pip install -r requirements.txt`
4. Start command:
   - `uvicorn main:app --host 0.0.0.0 --port 10000`
5. Upload `ai_detector.h5` to server path:
   - `<repo-root>/model/ai_detector.h5`

## Notes

- CORS is enabled in FastAPI for local and deployed frontend access.
- Prediction label coloring:
  - Green: `Real Image`
  - Red: `AI Generated`
- UI includes drag-drop upload, preview, loading animation, and animated result reveal.

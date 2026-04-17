# MicroInovate - Poultry Diagnostics AI

This is a prototype web application for AI-based poultry fecal analysis using smartphone-mounted microscope images.

## Project Structure

- `backend/`: FastAPI server for image processing and diagnosis.
- `frontend/`: React + TypeScript + Tailwind CSS frontend for image upload and result visualization.

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Future Roadmap

- [ ] Integrate real AI model (TensorFlow.js or PyTorch backend).
- [ ] Add camera control features via Capacitor.
- [ ] Implement offline-first support (PWA).
- [ ] History and flock management dashboard.

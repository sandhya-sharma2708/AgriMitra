# AGRI MITRA Frontend Demo

Responsive frontend prototype for the AGRI MITRA AI-Based Intelligent Agriculture Decision Support System.

## Run it
1. Extract the project folder if downloaded as a ZIP.
2. Open `index.html` in a modern browser.
3. No package installation or build command is required.

## Included screens
- Overview dashboard
- Crop recommendation form
- Market price forecast form
- Plant disease image upload and preview
- Weather & forecast screen
- Prediction history with filters and row deletion

## Important
This is a frontend-only prototype. It does not run a trained ML model or fetch live weather/market data. The dashboard chart, summary metrics, weather figures, and price card are illustrative placeholders. Form submissions demonstrate UI states only.

## Integrating with the planned Flask backend
The implementation plan describes Flask/Jinja templates and service endpoints. To integrate this UI:
- Move the shared layout into `app/templates/base.html` and pages into the corresponding Jinja template folders.
- Replace the demo crop form handler with a POST request to `/api/crop/predict` (or the route configured in Flask).
- Replace the demo price form handler with a request to `/api/price/predict`.
- Send the selected image as `multipart/form-data` to `/api/disease/predict`.
- Replace weather placeholders with `/api/weather` and live API results.
- Populate history from authenticated user's stored prediction records.
- Add CSRF tokens and server-side validation when rendering/submitting forms.

Use only validated model output and reliable, documented agricultural data for real recommendations.

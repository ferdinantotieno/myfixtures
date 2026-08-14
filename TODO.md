# Task: Add Images to Products

## Objective
Make product images fully functional across the backend API and frontend.

## Backend Changes
- [x] Added `MEDIA_URL` and `MEDIA_ROOT` to `kbfixtures/settings.py`
- [x] Served media files during development in `kbfixtures/urls.py`
- [x] Added `image_url` (absolute URL) field to `ProductSerializer` in `customer/serializer.py`
- [x] Verified: `python3 manage.py check` passes with no issues
- [x] Verified: No pending migrations (Product `image` field already existed)

## Frontend Changes
- [x] `LandingPage.jsx` — display products using `product.image_url` (absolute URL)
- [x] `AdminDashboard.jsx` — added image file upload to product form (multipart/form-data)
- [x] `AdminDashboard.jsx` — added image column to product table
- [x] Verified: `npm run build` builds successfully

## Result
Products now support image uploads via the admin dashboard, and images are displayed on the public landing page with full URLs.

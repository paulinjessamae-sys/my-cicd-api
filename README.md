# Automating the API Lifecycle: CI/CD Pipeline (`my-cicd-api`)

A RESTful Node.js and Express API with automated testing (Jest & Supertest) and a Continuous Integration / Continuous Deployment (CI/CD) pipeline configured via GitHub Actions and hosted on Render.

---

## 🛠️ Tools & Technologies Used
- **Backend Framework:** Node.js & Express
- **Testing Framework:** Jest & Supertest (Unit & Integration Tests)
- **Version Control & CI/CD Platform:** GitHub & GitHub Actions (`.github/workflows/ci-cd.yml`)
- **Cloud Hosting / Deployment Target:** Render (`https://my-cicd-api.onrender.com`)

---

## 🔗 Live API Endpoints
- **`GET /health`** — Health check endpoint returning API status and timestamp.
- **`GET /api/items`** — Retrieves the list of sample menu items (`Iced Coffee`, `Matcha Latte`).
- **`POST /api/calculate`** — Calculates the total cost based on `price` and `quantity` sent in the JSON request body.

---

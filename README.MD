#  BFHL Full Stack Engineering Challenge

##  Overview

This project is a full-stack implementation of the **SRM Full Stack Engineering Challenge**.
It includes:

* A **REST API** (`POST /bfhl`) that processes hierarchical node relationships
* A **frontend UI** to interact with the API and visualize results

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js
* CORS

### Frontend

* HTML
* CSS (Dark UI)
* Vanilla JavaScript

### Hosting

* Backend: Render
* Frontend: Netlify

---

##  Live Links

* **API Endpoint:**
  https://bfhl-api-85na.onrender.com/bfhl

* **Frontend:**
  https://cheerful-syrniki-8928db.netlify.app

---

##  API Specification

### Endpoint

```
POST /bfhl
```

### Request Body

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Response Structure

```json
{
  "user_id": "yourname_ddmmyyyy",
  "email_id": "your_email@srmist.edu.in",
  "college_roll_number": "your_roll_number",
  "hierarchies": [],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {}
}
```

---

##  Features

* ✅ Validates node format (`X->Y`)
* ✅ Handles invalid inputs
* ✅ Detects duplicate edges
* ✅ Builds hierarchical trees
* ✅ Detects cycles
* ✅ Supports multiple independent trees
* ✅ Calculates tree depth
* ✅ Generates summary insights

---

##  Example

### Input

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Output

* Root: A
* Tree: A → B → D, A → C
* Depth: 3

---

##  How to Run Locally

### 1. Clone Repository

```
git clone https://github.com/yourusername/bfhl-api.git
cd bfhl-api
```

### 2. Install Dependencies

```
npm install
```

### 3. Run Server

```
node index.js
```

Server will run on:

```
http://localhost:3000
```

---

##  Frontend Usage

1. Open the deployed frontend
2. Enter input like:

```
A->B, A->C, B->D
```

3. Click **Submit**
4. View structured results

---

##  Notes

* API supports up to 50 nodes with response time < 3 seconds
* CORS is enabled for cross-origin requests
* Render free tier may cause initial delay (cold start)

---

##  Author

* Name: Your Name
* Email: [your_email@srmist.edu.in](mailto:your_email@srmist.edu.in)
* Roll Number: your_roll_number

---

##  Submission

This project fulfills all requirements:

* ✔ Hosted API
* ✔ Hosted frontend
* ✔ Public GitHub repository

---

##  Acknowledgment

Built as part of the SRM Full Stack Engineering Challenge.

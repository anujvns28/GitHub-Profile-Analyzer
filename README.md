# GitHub Profile Analyzer

A full-stack GitHub Profile Analyzer built using **Node.js, Express.js, MySQL, React, and Tailwind CSS**. The application fetches public GitHub profile data, generates useful insights, stores the analysis in MySQL, and displays it through a modern dashboard.

## Features

### Backend

* Fetch GitHub user profile using GitHub Public API
* Analyze profile statistics
* Store analyzed data in MySQL
* Update existing profiles automatically
* Search analyzed profiles
* Pagination support
* Refresh profile analysis

### Frontend

* Search GitHub users
* View analyzed profiles
* Detailed profile dashboard
* Top programming languages
* Popular repository
* Profile score calculation
* Refresh analysis button
* Responsive UI with Tailwind CSS

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MySQL
* Axios
* dotenv
* cors

### Third-Party API

* GitHub REST API

## Project Structure

### Frontend

```text
src/
├── components/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

### Backend

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── server.js
├── .env
└── schema.sql
```

## Database Schema

```sql
CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    github_id BIGINT UNIQUE,
    username VARCHAR(100) UNIQUE,
    name VARCHAR(255),
    bio TEXT,
    followers INT,
    following INT,
    public_repos INT,
    total_stars INT,
    total_forks INT,
    account_age_days INT,
    profile_score INT,
    popular_repo VARCHAR(255),
    top_languages JSON,
    avatar_url TEXT,
    profile_url TEXT,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd github-profile-analyzer
```

## Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer

GITHUB_TOKEN=your_github_token
```

Run backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

### Analyze GitHub Profile

```http
POST /api/profiles/:username
```

Example:

```http
POST /api/profiles/octocat
```

### Get All Profiles

```http
GET /api/profiles
```

### Search Profiles

```http
GET /api/profiles?search=octo
```

### Pagination

```http
GET /api/profiles?page=1&limit=5
```

### Get Single Profile

```http
GET /api/profiles/:username
```

### Refresh Existing Analysis

```http
PUT /api/profiles/:username/refresh
```

## Insights Generated

The application calculates:

* Followers Count
* Following Count
* Public Repositories
* Total Stars
* Total Forks
* Top Languages
* Most Popular Repository
* Account Age (Days)
* Profile Score

### Profile Score Formula

```text
Profile Score =
(Followers × 2)
+ (Repositories × 3)
+ (Stars × 5)
+ (Forks × 2)
```

## Future Improvements

* Authentication
* GitHub OAuth Login
* Charts and Analytics
* Export Reports
* User Activity Tracking
* Dark Mode

## Author

Developed as part of a Node.js Backend Assignment.

**Tech Stack:** Node.js • Express.js • MySQL • React • Tailwind CSS

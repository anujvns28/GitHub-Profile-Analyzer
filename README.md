# GitHub Profile Analyzer API

A backend service built using **Node.js, Express.js, MySQL, and GitHub REST API** that analyzes GitHub user profiles, generates useful insights, stores them in a MySQL database, and provides APIs to access the analyzed data.

## Features

* Fetch GitHub user profile using GitHub Public API
* Analyze profile statistics
* Store analyzed data in MySQL
* Update existing profiles automatically
* Search analyzed profiles
* Pagination support
* Refresh profile analysis
* RESTful API architecture

## Tech Stack

* Node.js
* Express.js
* MySQL
* Axios
* dotenv
* cors

## Third-Party API

* GitHub REST API

## Project Structure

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

## Setup

Install dependencies:

```bash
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

Run server:

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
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

The API calculates and stores:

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

## Sample Response

```json
{
  "success": true,
  "message": "Profile analyzed successfully",
  "data": {
    "username": "octocat",
    "followers": 100,
    "public_repos": 8,
    "total_stars": 45,
    "profile_score": 449
  }
}
```

## Future Improvements

* GitHub OAuth Authentication
* Swagger API Documentation
* Redis Caching
* Analytics Dashboard
* Rate Limiting
* Unit & Integration Tests

## Author

Developed as part of a Node.js Backend Assignment.

**Tech Stack:** Node.js • Express.js • MySQL • GitHub REST API

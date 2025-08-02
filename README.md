# Docker 2-Tier App: Node.js + MySQL + Nginx

This project is a beginner-friendly 2-tier application using Docker Compose. It includes:

- A Node.js Express app
- A MySQL database
- An Nginx reverse proxy

## 🌐 Architecture

Nginx --> Node.js (Web/API) --> MySQL (Database)

## 🚀 Getting Started

### 1. Clone the Repo

```bash
git clone <your-repo-url>
cd docker-2tier-app
```

### 2. Build and Run

```bash
docker-compose up --build
```

### 3. Visit the App

Open your browser to [http://localhost](http://localhost) (or EC2 Public IP)

## 📁 Folder Structure

```
.
├── app/             # Node.js app
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── nginx/           # Nginx config
│   └── default.conf
├── docker-compose.yml
└── README.md
```

## 📦 Features

- Docker Compose for multi-container setup
- MySQL data persistence via volume
- Healthchecks for services
- Nginx reverse proxy
- Deployable on AWS EC2

## 🧠 Interview Ready

You can now confidently talk about Docker, Compose, volumes, healthchecks, and deployment.

---

Happy Learning! 🚀

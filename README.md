# todo-list-front

# 📝 Full-Stack Task Management Solution

A modern web application built with a decoupled architecture, designed for efficient task tracking and reliable data management.

## 🚀 Project Overview
This project is a **full-stack Task Management System** that leverages **Vue.js** for a dynamic, reactive frontend and **Spring Boot** for a robust RESTful API.
The backed is separate  the repository is "backend-todo-list" because is shared with Angular State Management.
The application implements a complete **CRUD lifecycle**, allowing users to manage tasks with metadata such as assignee details (First/Last Name) and completion status.

## 🛠️ Technical Stack
* **Frontend:** Vue.js 🟢
* **Backend:** Spring Boot 🍃 (Java)
* **Database:** PostgreSQL 🐘
* **Infrastructure:** Docker 🐋

## 🏗️ Key Features & Architecture
* **Data Persistence:** The system utilizes a **PostgreSQL** relational database managed via **Docker containerization**. This ensures complete service isolation and a "plug-and-play" setup.
* **RESTful Communication:** Seamless integration between the frontend and the backend API.
* **Environment Consistency:** Thanks to Docker, the entire infrastructure can be replicated across different systems without configuration conflicts.

## 📦 Installation & Setup
To run the project using Docker, navigate to the root directory and run:

```bash
docker-compose up --build

npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

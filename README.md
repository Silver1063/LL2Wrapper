![SEI_211670403](https://github.com/user-attachments/assets/9f5e307d-988c-4b3d-9105-5862a10f027f)
# Project Overview
A Node.js server application built with Express that interacts with the Launch Library 2 API. This project provides a custom API layer that includes search history tracking and response caching using MongoDB. This application serves as a wrapper for space-related data. It allows users to search for astronauts, launches, and events while automatically logging search trends and caching detailed results to improve performance and reduce API load.
# Key Features
- Unified Search: Queries multiple LL2 endpoints (Astronauts, Launches, Events) simultaneously.
- Smart Caching: Detailed item views are stored in MongoDB to speed up subsequent requests.
- Search Analytics: Tracks how many times specific terms are searched and when they were last accessed.
- Async/Await: Clean, non-blocking code using modern JavaScript ES Modules.
# Getting Started
## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Atlas or local instance)
- A `.env` file with your database credentials
```
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=your_cluster_url
DB_NAME=your_db_name
```
## Usange
```
npm run start
```
From there, use in whichever way you want, make querys from curl `curl localhost:8888/docs` or whatever you want.
# Tools Used
- Language: JavaScript (Node.js)
- Libraries: Express.js, MongoDB, Axios

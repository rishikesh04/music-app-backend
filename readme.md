

#  Music App Backend

A simple backend for a music app built with **Node.js**, **Express**, and **MongoDB**.

This project currently focuses on **authentication** and **role-based access control**.

##  Features

- User and Artist authentication
- JWT-based login system
- Password hashing with bcrypt
- Role-based authorization
- Artists can create:
  - Music
  - Albums
- Users will be able to access music and album data *(GET APIs will be added later)*
- File upload support with Multer
- Image/File storage support with ImageKit

---

##  Roles

### User
- Can register and login
- Will be able to access music and albums later

### Artist
- Can register and login
- Can create music
- Can create albums

---

##  Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- Multer
- ImageKit
- Cookie Parser
- dotenv

---

##  Dependencies

```json
{
  "@imagekit/nodejs": "^7.3.0",
  "bcryptjs": "^3.0.3",
  "cookie-parser": "^1.4.7",
  "dotenv": "^17.3.1",
  "express": "^5.2.1",
  "jsonwebtoken": "^9.0.3",
  "mongoose": "^9.3.2",
  "multer": "^2.1.1"
}
````

---

## Folder Structure

```bash
src/
│
├── controllers/
│   ├── auth.controller.js
│   └── music.controller.js
│
├── db/
│   └── db.js
│
├── models/
│   ├── music.model.js
│   └── user.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── music.routes.js
│
├── services/
│   └── storage.service.js
│
└── app.js

.env
.gitignore
package.json
package-lock.json
readme.md
server.js
```

---

##  Setup

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

```env
PORT=3000
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
```

### 4. Run the server

```bash
npm run dev
```

or

```bash
node server.js
```

---

##  Current Status

###  Implemented

* POST APIs
* Authentication
* Role-based access control
* Artist-only create actions

###  Coming Next

* GET APIs for music and albums
* Better validation
* Update/Delete APIs
* Cleaner error handling

---

##  API Overview

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Music / Albums

* `POST /api/music/...` *(Artist only)*

> More routes will be added later.

---

## Purpose of This Project

Built this project to practice:

* Backend folder structure
* Authentication and authorization
* MongoDB schema design
* File upload flow
* Role-based backend logic

---

## 👨‍💻 Author

Made by **Rishikesh**


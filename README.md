# LearnZone - School Learning Management System

A school learning platform built using the MERN (MongoDB, Express.js, React.js, Node.js) stack. Teachers and admins upload lectures, notes, and textbooks organised by subject, so students who face difficulties in understanding lessons can read and download helpful materials to learn faster and better.


## Demo

Click the link below to see the demonstration of the Library Management System.

Link 👉 https://drive.google.com/file/d/1CLe_hFuexZz6_2FP0f82Rv3npHdK6lj5/view?usp=sharing 👈


## Actors & How They Log In

LearnZone is a single app (the `frontend` app) plus the `backend` API. There is **one login page** (`/login`) - after login you are routed to the correct area for your role automatically.

| Actor   | Role in DB | How to register                                   | Logs in at          | Routed to (after login)                                  |
|---------|------------|---------------------------------------------------|---------------------|----------------------------------------------------------|
| Student | `user`     | `/register` (choose **Student**)                  | `/login`            | `/` (home) - browses, reads, requests downloads          |
| Teacher | `teacher`  | `/register` (choose **Teacher**)                  | `/login`            | `/manage/books` (staff console) + can visit `/` (student area) |
| Admin   | `admin`    | Auto-created on backend startup from `.env` `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | `/login` | `/manage/books` (staff console) + `/manage/users` (admin only) |

- The staff console lives under the `/manage/*` routes and shows a sidebar with Upload Material, All Materials, Categories, Notifications, My Profile, and (admins only) All Users.
- The **Manage** link in the navbar takes teachers/admins to the staff console; the **Student Area** link in the sidebar returns to the student side.
- A `/register` page lets anyone create a **Student** or **Teacher** account. **Admin** accounts are seeded by the school, never self-registered.

## Features

### Students
- Registration & Login: choose **Student** at `/register`.
- Browse Materials: browse by subject category and filter between Lectures and Textbooks.
- Search Materials: filter by subject and search by title.
- Read Online: read lectures and textbooks online without requesting downloads.
- Request Download: send a request to teachers/admins to download a material.
- Notifications: view the status of download requests.

### Teachers & Admins (Staff Console)
- Staff Login: after login, teachers and admins are routed to the staff console automatically.
- Register Teacher: choose **Teacher** at `/register`.
- Upload Material: upload lectures, notes, and textbooks with title, teacher/author, subject, short description, cover image, and PDF file.
- Edit / Delete Material: update or remove uploads at any time.
- Manage Categories (Subjects): add or remove school subjects used to organise materials.
- Manage Download Requests: accept or reject student download requests.
- View All Users: **admin only** - display all registered users and admins.

### Authentication & Access Control
- Admin: full access - manage everything including users.
- Teacher: upload/manage materials, categories, and download requests. Cannot view all users.
- Student: browse, read, and request downloads only.

### School Subjects (default categories, seeded on first run)
Mathematics, English, Science, Physics, Chemistry, Biology, History, Geography, Information Technology, Literature, Business Studies, Commerce, Agriculture, Health Science, Civic Education


## Technologies Used

### Frontend
- React with Vite
- Tailwind CSS for styling
- Axios for API calls
- React Hot Toast for notifications

### Backend
- Node.js with Express.js
- MongoDB for the database
- Multer for handling book cover image and PDF uploads
- dotenv for environment variables


## Installation

Clone the repository and navigate to each project folder to install dependencies.
```bash
  git clone https://github.com/MrTharinduDasantha/Event-Planning-System.git
  cd Event-Planning-System
```
#### Folder Setup
The project is divided into two main folders: frontend and backend. (An older legacy `admin` folder exists but is no longer used - the staff console is built into the `frontend` app.)
- Navigate to each folder (frontend, backend) and run.
```bash
npm install
```
#### Environment Variables
Before running the app, configure the .env file in the backend folder with the necessary environment variables.
- Create a .env file in the backend folder.
- Replace placeholders with your actual values:
```bash
PORT = 5000
JWT_SECRET = library_management_secret
MONGO_URI = Enter your mongodb uri
```
#### Run the Project.
- Start the backend server
```bash
cd backend
npm start
```
- Start the frontend (single app - students, teachers, and admins all use this)
```bash
cd ../frontend
npm start
```


## Usage
1. Open the app at http://localhost:5174 (or the Vite port shown).
2. Register as a **Student** or **Teacher**, or log in with the seeded **Admin** account.
3. Students land on the home page; teachers and admins land on the staff console and can switch to the student area via the sidebar.
4. The app is fully responsive - on phones the navbar collapses into a menu and the staff sidebar becomes a slide-in drawer.


## Deployment (Vercel + Render)

The repo is split into two independent apps: `frontend` (single SPA for students, teachers, and admins) and `backend` (Express API). The legacy `admin` app is deprecated and should not be deployed.

### Frontend (Vercel)
- Create a Vercel project for `frontend`.
- **Root Directory:** `frontend`, **Framework:** Vite.
- Build command `npm install && npm run build`, output directory `dist`.
- Add an environment variable `VITE_API_URL` = your deployed backend URL (e.g. `https://your-backend.onrender.com`). If unset, it falls back to `http://localhost:5000`.
- A `vercel.json` inside the app provides SPA rewrites so client-side routes (`/books`, `/manage/*`, etc.) resolve correctly.

### Backend (Render / Railway / any Node host)
- Root directory `backend`, build `npm install`, start `node server.js`.
- Required env vars: `PORT`, `MONGO_URI`, `JWT_SECRET`, and `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (used to seed the first admin on startup).
- Set `CORS` as needed so the frontend origin can call the API.
- Uploaded book PDFs and cover images are served from `/uploads` on the backend, so the frontend builds their URLs from `VITE_API_URL`.


## Screenshots

![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%201.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%202.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%203.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%204.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%205.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%206.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%207.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%208.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%209.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/0b5d42c720c419b4a2dd963e2d702d9101aeabab/Img%20-%2010.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2011.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2012.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2013.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2014.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2015.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2016.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2017.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2018.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2019.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2020.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2021.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2022.png)
![image alt](https://github.com/MrTharinduDasantha/Library-Management-System/blob/8963aa89b0e08911f7c9719882afd169bd9fa958/Img%20-%2023.png)

<h4 align="center"> Don't forget to leave a star ⭐️ </h4>


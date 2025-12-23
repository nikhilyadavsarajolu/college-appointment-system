# College Appointment System – Backend APIs

This project is a backend REST API built using Node.js, Express, and MongoDB.
It allows students to book appointments with professors based on available time slots.

This project was developed as part of an interview assignment.

---

## Features

- Student and Professor authentication using JWT
- Professors can add available time slots
- Students can view available slots
- Students can book appointments
- Professors can cancel appointments
- Role-based access control

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

---

## Project Structure
src/

├── controllers/

├── models/

├── routes/

├── middleware/

├── config/

├── app.js

└── server.js


---

## Setup Instructions

### 1. Clone the repository

git clone https://github.com/nikhilyadavsarajolu/college-appointment-system.git

cd college-appointment-system


### 2. Install dependencies

npm install


### 3. Environment Variables

Create a `.env` file in the root directory and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret


### 4. Run the server


Server will start at:

http://localhost:5000


---

## API Flow Summary

1. Student authenticates
2. Professor authenticates
3. Professor adds available time slots
4. Student views available slots
5. Student books an appointment
6. Another student books a different slot
7. Professor cancels an appointment
8. Student checks appointments and sees no pending bookings

---

## Notes

- This is a backend-only project
- All protected APIs require JWT authentication
- APIs were tested using Postman

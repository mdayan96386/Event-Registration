# Event Registration API

A RESTful API to manage events and user registrations. Users can create events, view all events, register for events, and get all registrations for a specific event.

---

## 🛠 Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- dotenv
- colors (for console logs)
- express-async-handler

---

## 🚀 Features

- Create new events
- Get all events (filter by date & location)
- Register users for events
- Get all registrations for a specific event
- Centralized error handling
- JSON responses for API requests

---

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/mdayan96386/Event-Registration

2. Install dependencies:

npm install


3. Create a .env file in the root folder:

PORT=5000
MONGO_URI=<your-mongodb-connection-string>
NODE_ENV=development


4. Start the server:

npm run dev

The server will start at http://localhost:8080.


📌 API Endpoints
### Events

| Method | Endpoint  | Description                                       |
|--------|-----------|---------------------------------------------------|
| POST   | /events   | Create a new event                                |
| GET    | /events   | Get all events (optional filters: date, location) |


### Registrations

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| POST   | /events/:id/register      | Register a user for an event       |
| GET    | /events/:id/registrations | Get all registrations for an event |


🔹 Request & Response Examples

### Create Event
**Request:**

POST /events
{
  "title": "Tech Meetup",
  "date": "2025-09-20",
  "location": "Mumbai"
}


Response (201 Created):

{
  "_id": "64f7e1234567890abcdef123",
  "title": "Tech Meetup",
  "date": "2025-09-20T00:00:00.000Z",
  "location": "Mumbai",
  "__v": 0
}

### Register User

**Request:**

POST /events/64f7e1234567890abcdef123/register
{
  "name": "John Doe",
  "email": "john@example.com"
}


Response (201 Created):

{
  "_id": "64f7e9876543210abcdef456",
  "event": "64f7e1234567890abcdef123",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2025-09-15T10:00:00.000Z",
  "updatedAt": "2025-09-15T10:00:00.000Z",
  "__v": 0
}

⚡ Error Handling

All errors are returned as JSON:

{
  "message": "Error message here",
  "stack": "Stack trace in development only"
}


💻 Deployment

Push your code to GitHub.

Deploy on a platform like Render or Railway.

Set your environment variables (PORT and MONGO_URI) on the deployment platform.

Access your live API via the provided URL.

---

Author

Mohammad Ayan

This README includes:  
- Installation instructions  
- API endpoints with request/response examples  
- Error handling explanation  
- Deployment instructions  

---



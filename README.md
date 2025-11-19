# SafeTrack Incident Manager - COMP229 Project Part 1 (First Release)

Solo project backend for COMP229 - Web Application Development.

This first release focuses on:
- A clean Express + MongoDB backend
- Full CRUD for incidents
- Basic authentication (register/login) with JWT
- Clear, human-friendly API structure that is easy to demo in Postman

## 1. Getting Started

### Step 1: Clone or copy the project

```bash
git clone <your-repo-url>
cd SafeTrackIncidentManager
```

Or just unzip the archive provided and open the folder in VS Code.

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

1. Copy `.env.example` to `.env`
2. Replace the `MONGO_URI` with your own MongoDB Atlas connection string
3. Choose a strong value for `JWT_SECRET`

### Step 4: Run the server in development mode

```bash
npm run dev
```

You should see something like:

```text
✅ MongoDB connected: <your-host>
✅ SafeTrack Incident Manager API running on http://localhost:4000
```

### Step 5: Test the base route

Open your browser and go to:

- `http://localhost:4000/`

You should get a small JSON response confirming that the API is running.

## 2. API Overview (for Postman demo)

### Auth routes (Public)

- `POST /api/auth/register`
  - body: `{ "fullName": "...", "email": "...", "password": "..." }`
  - returns: user info + JWT token

- `POST /api/auth/login`
  - body: `{ "email": "...", "password": "..." }`
  - returns: user info + JWT token

### Incident routes (Protected - require Bearer token)

- `POST /api/incidents`
  - headers: `Authorization: Bearer <JWT>`
  - body example:
    ```json
    {
      "title": "Website outage in Toronto",
      "description": "Users cannot log in to the portal.",
      "priority": "high",
      "tags": ["frontend", "login", "urgent"]
    }
    ```

- `GET /api/incidents`
  - headers: `Authorization: Bearer <JWT>`

- `GET /api/incidents/:id`
  - headers: `Authorization: Bearer <JWT>`

- `PUT /api/incidents/:id`
  - headers: `Authorization: Bearer <JWT>`
  - body example:
    ```json
    {
      "status": "in_progress",
      "assignedTo": "<some-user-id>"
    }
    ```

- `DELETE /api/incidents/:id`
  - headers: `Authorization: Bearer <JWT>`

## 3. Suggested screenshots for your assignment

For your External Design Document and submission, you can capture:

1. **VS Code project structure**  
   - Show `config/`, `models/`, `controllers/`, `routes/`, `middleware/`, `server.js`

2. **Terminal running the server**  
   - Screenshot of `npm run dev` with the green checkmarks

3. **MongoDB Atlas / Compass**  
   - Show the `safetrack_db` database and the `incidents` + `users` collections

4. **Postman – Register User**  
   - Successful `POST /api/auth/register` with 201 response

5. **Postman – Login User**  
   - Successful `POST /api/auth/login` with token visible

6. **Postman – Create Incident**  
   - `POST /api/incidents` with Authorization header and body

7. **Postman – List Incidents**  
   - `GET /api/incidents` returning an array of incidents

These screenshots will fit perfectly into your External Design Document (EDD v1) and into your video demo.

## 4. Next Steps for later releases

- Add a React frontend (MERN full stack)
- Improve validation and error handling
- Add filtering and search for incidents
- Add roles (admin vs regular user) for more advanced authorization

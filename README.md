# Mini Scheduling System

A small scheduling application where employees can be assigned to different jobs based on their role, availability, and time slot compatibility.

## Project Links
- **GitHub Repository**: [https://github.com/shaiksumaiah/mini-scheduling-system](https://github.com/shaiksumaiah/mini-scheduling-system)
- **Demo Video**: [Google Drive Link](https://drive.google.com/file/d/1Bu-82pS-8L6xqo0PBLSodDNrxrKm4xPy/view?usp=sharing)

## Tech Stack
- **Backend:** Flask
- **Frontend:** React (Vite)
- **Styling:** Vanilla CSS
- **Data Storage:** Local JSON files

## Logic & Rules
The system enforces the following scheduling rules on the backend:
1. **No Double Booking:** An employee cannot be assigned to more than one job at the same time.
2. **No Overlapping Time Slots:** Employees cannot be assigned to jobs whose time windows overlap.
3. **Availability Filtering:** If an employee is marked unavailable, the assignment is rejected.

## Setup & Running

### Prerequisites
- Python 3.10+
- Node.js & npm

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate  # On Windows
   source venv/bin/activate  # On macOS/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask server:
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`.

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.

## Deliverables
- **Employees:** Managed in `backend/data/employees.json`
- **Jobs:** Managed in `backend/data/jobs.json`
- **Schedule:** Managed in `backend/data/schedule.json`

## Notes
- The demo uses a set of seed data for 5 employees and 5 jobs with various roles and time slots.
- Errors are handled gracefully on both the frontend and backend with descriptive messages.

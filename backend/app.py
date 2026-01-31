from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
EMPLOYEES_FILE = os.path.join(DATA_DIR, 'employees.json')
JOBS_FILE = os.path.join(DATA_DIR, 'jobs.json')
SCHEDULE_FILE = os.path.join(DATA_DIR, 'schedule.json')

def load_json(file_path):
    if not os.path.exists(file_path):
        return []
    with open(file_path, 'r') as f:
        return json.load(f)

def save_json(file_path, data):
    with open(file_path, 'w') as f:
        json.dump(data, f, indent=2)

def is_overlapping(start1, end1, start2, end2):
    """
    Checks if two time periods overlap.
    Arguments:
        start1, end1: Time strings in HH:MM format for the first period.
        start2, end2: Time strings in HH:MM format for the second period.
    Returns:
        True if periods overlap, False otherwise.
    """
    # Convert HH:MM to minutes from midnight for easier comparison
    s1 = int(start1.split(':')[0]) * 60 + int(start1.split(':')[1])
    e1 = int(end1.split(':')[0]) * 60 + int(end1.split(':')[1])
    s2 = int(start2.split(':')[0]) * 60 + int(start2.split(':')[1])
    e2 = int(end2.split(':')[0]) * 60 + int(end2.split(':')[1])
    
    # Standard overlap condition: max(starts) < min(ends)
    return max(s1, s2) < min(e1, e2)

@app.route('/employees', methods=['GET'])
def get_employees():
    return jsonify(load_json(EMPLOYEES_FILE))

@app.route('/jobs', methods=['GET'])
def get_jobs():
    return jsonify(load_json(JOBS_FILE))

@app.route('/schedule', methods=['GET'])
def get_schedule():
    return jsonify(load_json(SCHEDULE_FILE))

@app.route('/assign', methods=['POST'])
def assign_employee():
    """
    Assigns an employee to a job after validating rules.
    Rules:
    1. Employee must exist.
    2. Job must exist.
    3. Employee must be available (Rule 3).
    4. Employee must not have an overlapping assignment (Rules 1 & 2).
    """
    data = request.json
    employee_id = data.get('employeeId')
    job_id = data.get('jobId')
    
    employees = load_json(EMPLOYEES_FILE)
    jobs = load_json(JOBS_FILE)
    schedule = load_json(SCHEDULE_FILE)
    
    employee = next((e for e in employees if e['id'] == employee_id), None)
    job = next((j for j in jobs if j['id'] == job_id), None)
    
    if not employee or not job:
        return jsonify({"error": "Employee or Job not found"}), 404
    
    # Rule 3: Availability Filtering
    # Rejects assignment if employee's availability status is False.
    if not employee.get('availability', False):
        return jsonify({"error": "Employee is marked as unavailable"}), 400
    
    # Check for overlaps (Rules 1 & 2)
    # Rule 1: No Double Booking - Check if employee is already assigned to another job at the same time.
    # Rule 2: No Overlapping Time Slots - Prevent any overlap between job windows.
    new_job_start = job['startTime']
    new_job_end = job['endTime']
    
    for entry in schedule:
        if entry['employeeId'] == employee_id:
            existing_job = next((j for j in jobs if j['id'] == entry['jobId']), None)
            if existing_job:
                if is_overlapping(new_job_start, new_job_end, existing_job['startTime'], existing_job['endTime']):
                    return jsonify({"error": "Employee is already booked for an overlapping time slot"}), 400

    # Create assignment and persist to JSON
    assignment = {
        "id": int(datetime.now().timestamp()), # Unique ID based on timestamp
        "employeeId": employee_id,
        "employeeName": employee['name'],
        "role": employee['role'],
        "jobId": job_id,
        "jobName": job['name'],
        "startTime": job['startTime'],
        "endTime": job['endTime']
    }
    
    schedule.append(assignment)
    save_json(SCHEDULE_FILE, schedule)
    
    return jsonify(assignment), 201

@app.route('/assign/<int:assign_id>', methods=['DELETE'])
def delete_assignment(assign_id):
    schedule = load_json(SCHEDULE_FILE)
    new_schedule = [entry for entry in schedule if entry['id'] != assign_id]
    
    if len(new_schedule) == len(schedule):
        return jsonify({"error": "Assignment not found"}), 404
        
    save_json(SCHEDULE_FILE, new_schedule)
    return jsonify({"message": "Assignment deleted"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)

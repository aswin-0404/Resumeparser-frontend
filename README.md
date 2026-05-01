# Resume Parser & Job Matching – Frontend

## Overview  
This frontend is built using React and Tailwind CSS to provide a user interface for the Resume Parser and Job Matching system.

It allows users to upload resumes, edit parsed data, browse job listings, and evaluate candidate-job fitment through a scoring interface.

---

## Tech Stack & Usage  

### React 18  
Used to build a dynamic, component-based user interface.

### Tailwind CSS  
Used for styling and creating responsive UI components.

### Axios  
Used to communicate with backend APIs.

---

## Core Features  

### Resume Upload  
- Upload PDF/DOCX files  
- Sends file to backend  
- Shows upload state  

---

### Resume Parsing  
- Automatically triggered after upload  
- Displays extracted data  
- Fields:
  - Name  
  - Email  
  - Phone  
  - Skills  
  - Experience  

---

### Editable Candidate Form  
- Users can modify parsed data  
- Ensures correctness before saving  

---

### Job Listing  
- Fetch jobs from backend  
- Display:
  - Title  
  - Skills  
  - Experience  
  - Location  

- Includes:
  - “Match Against Job” button  

---

### Fitment Scoring UI  

Displays:

- Score percentage  
- Matched skills  
- Missing skills  
- Experience gap  

#### Color Coding:
- 🟢 Green → Score > 70%  
- 🟡 Yellow → 40% – 70%  
- 🔴 Red → Score < 40%  

---

### Candidate Database  
- List all candidates  
- Display:
  - Name  
  - Email  
  - Skills  
  - Experience  

---
## How to Run the Project  

Clone the repository: git clone https://github.com/aswin-0404/Resumeparser-frontend.git

Open the project in VS code.

Run the application

# CareerConnect – Online Job Portal

A beginner-friendly job portal built with **Python, Flask, HTML, CSS and SQLite**. Job seekers can create an account, browse and search job listings, and apply for jobs. An administrator can add and delete job listings.

## Features

- Responsive homepage with job cards
- Search by job title, company or location
- User registration and login
- Passwords stored as secure hashes
- Job detail pages
- Apply for jobs (duplicate applications are prevented)
- Job seeker dashboard showing submitted applications
- Admin dashboard to add and delete job listings
- SQLite database created automatically on first run
- Sample jobs included on first run

## Technologies

- Python 3
- Flask
- HTML5
- CSS3
- SQLite
- Werkzeug password hashing

## Project structure

```text
job-portal/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── job_details.html
│   ├── dashboard.html
│   └── admin.html
└── static/
    └── style.css
```

`database.db` is created automatically when the app starts. It is intentionally excluded from Git.

## Setup and run

### 1. Install Python

Install Python 3 from https://www.python.org/downloads/ and make sure Python is available in your terminal.

### 2. Open the project folder

Open a terminal in the `job-portal` folder.

### 3. Create a virtual environment (recommended)

Windows:

```bash
python -m venv .venv
.venv\Scripts\activate
```

macOS / Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the website

```bash
python app.py
```

Open this address in your browser:

http://127.0.0.1:5000

The database and sample job listings are created automatically.

## Demo administrator account

For local learning and demonstration only:

- Email: `admin@jobportal.com`
- Password: `Admin123!`

Log in with this account to add and delete job listings. Change or remove the demo credentials before deploying the application publicly.

## How to use

1. Open the homepage and browse the sample jobs.
2. Register a job-seeker account.
3. Log in and open a job description.
4. Select **Apply for this job**.
5. Open **My Applications** to view your applications.
6. Log out and log in using the demo administrator account to manage job listings.

## Database tables

- `users`: stores names, email addresses, password hashes and account roles.
- `jobs`: stores job title, company, location, type and description.
- `applications`: connects a job seeker to a job and records the application date.

## GitHub upload

1. Sign in to https://github.com/.
2. Select **New repository**.
3. Name it `job-portal`.
4. Add a description such as `A beginner-friendly job portal using Python Flask, HTML, CSS and SQLite`.
5. Choose Public if you want recruiters to view it.
6. Create the repository.
7. Upload the project files, or use Git commands:

```bash
git init
git add .
git commit -m "Initial job portal project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/job-portal.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Resume description

**Online Job Portal | Python, Flask, HTML, CSS, SQLite**

Developed a web-based job portal that allows users to register, log in, search job listings and submit applications. Implemented backend functionality using Python Flask and stored user, job and application data in SQLite. Created a responsive user interface using HTML and CSS.

## Learning outcomes

- Understanding frontend and backend development
- Creating Flask routes and handling HTML forms
- Working with relational databases and SQL
- Implementing registration, login and sessions
- Performing CRUD operations
- Organizing a project for GitHub

## Important notes

This is an educational portfolio project, not a production-ready recruitment platform. Before public deployment, add CSRF protection, stronger input validation, rate limiting, secure production configuration, HTTPS, and a proper admin-account setup. The built-in Flask development server and demo admin account are for local learning only.

## License

This project is available for learning and personal portfolio use.

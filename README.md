# RozgaarHub 🚀

A full-stack job portal for Delhi & NCR — built with Next.js 14, Spring Boot 3, PostgreSQL, JWT, and AWS S3._______

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), Tailwind CSS, TypeScript |
| Backend | Spring Boot 3.2, Spring Security, JWT |
| Database | PostgreSQL + JPA/Hibernate |
| File Storage | AWS S3 (resume PDFs) |
| API Docs | Swagger / OpenAPI |

---

## Project Structure

```
rozgaar-hub/
├── backend/          # Spring Boot API
│   └── src/main/java/com/rozgaarhub/
│       ├── config/       # Security, OpenAPI
│       ├── controller/   # REST endpoints
│       ├── dto/          # Request/Response models
│       ├── entity/       # JPA entities
│       ├── exception/    # Error handling
│       ├── repository/   # DB queries
│       ├── security/     # JWT filter & service
│       └── service/      # Business logic
└── frontend/         # Next.js app
    ├── app/              # Pages (App Router)
    │   ├── page.tsx          # Home
    │   ├── login/            # Login
    │   ├── register/         # Register
    │   ├── jobs/             # Job listings + [id]
    │   ├── dashboard/        # User dashboard
    │   └── admin/            # Admin panel
    ├── components/       # Reusable components
    ├── lib/              # API client + Auth context
    └── types/            # TypeScript interfaces
```

---

## Setup — Backend

### Prerequisites
- Java 17+
- Maven
- PostgreSQL running locally

### Steps

**1. Create database**
```sql
CREATE DATABASE rozgaarhub;
```

**2. Update credentials in `application.properties`**
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/rozgaarhub
spring.datasource.username=postgres
spring.datasource.password=yourpassword
```

**3. Add AWS S3 credentials**
```properties
aws.access.key=YOUR_KEY
aws.secret.key=YOUR_SECRET
aws.s3.bucket=rozgaarhub-resumes
aws.s3.region=ap-south-1
```

**4. Run the backend**
```bash
cd backend
mvn spring-boot:run
```

Backend starts at: `http://localhost:8080`
Swagger UI: `http://localhost:8080/swagger-ui.html`

**5. Seed sample data**
```bash
psql -U postgres -d rozgaarhub -f src/main/resources/seed.sql
```

---

## Setup — Frontend

### Prerequisites
- Node.js 18+
- npm or pnpm

### Steps

**1. Install dependencies**
```bash
cd frontend
npm install
```

**2. Configure environment**
```bash
# .env.local already has:
NEXT_PUBLIC_API_URL=http://localhost:8080
```

**3. Run the frontend**
```bash
npm run dev
```

Frontend starts at: `http://localhost:3000`

---

## Default Admin Account

| Field | Value |
|---|---|
| Email | admin@rozgaarhub.com |
| Password | admin123 |

> Created by the seed.sql script. Change the password after first login.

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login, get JWT |
| GET | /api/jobs | Public | List/search jobs |
| GET | /api/jobs/featured | Public | Featured jobs |
| GET | /api/jobs/{id} | Public | Job details |
| POST | /api/apply/{jobId} | USER | Apply with resume |
| GET | /api/user/applications | USER | My applications |
| GET | /api/user/profile | USER | My profile |
| PUT | /api/user/change-password | USER | Change password |
| PUT | /api/user/update-resume | USER | Update resume |
| GET | /api/admin/stats | ADMIN | Dashboard stats |
| GET | /api/admin/jobs | ADMIN | All jobs |
| POST | /api/admin/jobs | ADMIN | Create job |
| PUT | /api/admin/jobs/{id} | ADMIN | Update job |
| DELETE | /api/admin/jobs/{id} | ADMIN | Delete job |
| PATCH | /api/admin/jobs/{id}/toggle | ADMIN | Toggle active |
| GET | /api/admin/jobs/{jobId}/applications | ADMIN | Job applicants |
| PATCH | /api/admin/applications/{id}/status | ADMIN | Shortlist/Reject |
| GET | /api/admin/users | ADMIN | All users |
| DELETE | /api/admin/users/{id} | ADMIN | Delete user |

---

## Deployment

**Backend → Railway**
1. Push to GitHub
2. Connect Railway to the repo
3. Set environment variables in Railway dashboard
4. Deploy automatically

**Frontend → Vercel**
1. Push to GitHub
2. Import project in Vercel
3. Set `NEXT_PUBLIC_API_URL` to Railway backend URL
4. Deploy

---

## Features

**User**
- Register / Login with JWT auth
- Search jobs by title, company, area, type
- View full job details
- Apply with PDF resume upload
- Dashboard: track applications with status (Applied / Shortlisted / Rejected)
- Update resume, change password

**Admin**
- Dashboard with platform stats
- Add / Edit / Delete / Activate jobs
- View all applicants per job
- Download resume, shortlist or reject candidates
- View and delete user accounts

---



****

*Built by Ayanokji — B.Tech CSE, Indraprastha University*

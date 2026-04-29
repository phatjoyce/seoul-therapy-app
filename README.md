# Maeum (마음) — Seoul Therapy Booking Platform

A mental health booking platform designed for Seoul, South Korea. 
Maeum means "heart" and "mind" in Korean — the goal is to make 
therapy feel as accessible and destigmatized as any other wellness service.

Inspired by Gangnam Unni's approach to making medical services 
feel like a lifestyle choice, not a clinical obligation.

---

## The Problem

Mental health care in Korea carries significant social stigma. 
Finding and booking a therapist is confusing, clinical, and intimidating — 
especially for expats or younger generations. Maeum makes it feel safe, 
simple, and human.

---

## Features

- Intake quiz that matches patients to therapists based on specialty, language, and preference
- Therapist profiles with hospital affiliation, bio, ratings, and available time slots
- Session booking flow with confirmation and Google Calendar integration
- Bilingual support (Korean / English)
- Mobile and desktop responsive

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Figma Sites |
| Backend | Node.js + Express |
| Database | Supabase (PostgreSQL) |
| Version Control | GitHub |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /therapists | Returns all therapists |
| GET | /therapists/:id | Returns a single therapist by ID |
| POST | /appointments | Books a new appointment |
| GET | /appointments/:email | Returns all bookings for a patient |

---

## Database Schema

**therapists**
- name, specialty, hospital, location, language, gender, bio, rating, photo_url

**appointments**
- patient_name, patient_email, therapist_id, date, time, notes, status

---

## Sample Therapists

| Name | Specialty | Hospital | Location |
|---|---|---|---|
| Dr. Kim Soo-Jin | Anxiety & Depression | Samsung Medical Center | Gangnam |
| Dr. Lee Junho | Trauma & PTSD | Asan Medical Center | Songpa |
| Dr. Park Mirae | Relationship & Family | Maum & Maum Clinic | Mapo |
| Dr. Choi David | Expat & Cross-cultural | Mind Spa Korea | Yongsan |
| Dr. Jung Yuna | Burnout & Work Stress | Seoul National University Hospital | Jongno |

---

## Systems Design

User → Frontend (Figma Sites) → API (Express) → Database (Supabase)
                                      ↓
                              Notification Service
                           (KakaoTalk / Email confirmation)

---

## Running Locally

1. Clone the repo
2. Install dependencies: `npm install`
3. Create a `.env` file with your Supabase credentials
4. Run the server: `node index.js`
5. Visit `http://localhost:3000/therapists`

---

## Built by

Joyce Kim — Wellesley College, Data Science  
Gap year project, April 2026
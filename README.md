# TYMLY — Smart Academic Scheduling & Lecture Reminder Platform

> **Tagline:** *"Time well spent, classes well planned."*

TYMLY is a modern, responsive, and complete client-side academic scheduling SaaS web application. Built from scratch with React, Vite, Tailwind CSS, Lucide icons, Recharts, date-fns, and persistent LocalStorage state management.

---

## 🚀 Key Highlights & Implemented Features

### 1. 🛡️ Smart Timetable Collision Prevention Engine
- Evaluates start and end times across weekdays in real-time.
- If a user schedules a lecture that overlaps with an existing class, lab, or tutorial, the collision engine flags the conflict with an audible alert and precise timing breakdown, preventing unsanctioned double-booking.
- Provides Day View and Weekly Grid View with subject-specific color coding and faculty filters.

### 2. 👥 3 Tailored Role Workspaces & 1-Click Interactive Switcher
- **Undergraduate Student Workspace:**
  - Good morning / afternoon greeting based on local time.
  - Live digital countdown ticker to next upcoming lecture.
  - Real-time attendance gauge with a 75% red-line safety alert and safe skip counter.
  - 1-Click leave application workflow with status tracking.
- **Faculty / Course Lead Portal:**
  - Teaching schedule with room allocations.
  - Weekly teaching load calculator (e.g. 16 hrs/week target).
  - Curriculum progress and syllabus completion trackers.
  - Pending student leave reviews with advisor approve/reject actions.
- **Administrator Console:**
  - Campus-wide registry metrics (total students, faculty, departments).
  - Member directory with Search, Filter, Add, and Delete confirmation dialogs.
  - Institutional holiday management and official bulletin broadcast engine.
  - Fast invitation code generator.

### 3. ⏰ Intelligent Lecture Reminders
- Web Audio API synthesizer for audible reminder chimes.
- Configurable lead times (15m, 30m, 1h, 2h prior).
- Priority tags: Urgent, High, Medium, Low with completion checkboxes.

### 4. 📊 Attendance Analytics & Leave Management
- Subject-by-subject attendance ledger with live "+ Present" and "+ Absent" simulation.
- Audit history of past roll calls.
- Formal leave requests workflow (Medical, Academic Duty, Emergency) with reviewer audit comments.

### 5. 💬 Campus Community Hub & Announcements Feed
- Course discussion channels (Distributed Systems, Algorithms, Machine Learning).
- Peer problem-solving, professor answers, upvoting, and nested reply threads.
- High-priority announcement banners and campus facility maintenance notices.

### 6. 📈 Visual Reports & Productivity Telemetry (Recharts)
- Weekly workload distribution (Lecture attendance vs independent study hours).
- Subject attendance bar charts comparing compliance against the 75% threshold.
- Fall term monthly velocity area charts.
- Degree curriculum credits breakdown pie chart.

---

## 🎨 Visual Identity & Palette

- **Primary:** Deep Indigo `#4F46E5`
- **Secondary:** Soft Lavender `#8B85E9`
- **Background:** Clean Soft Gray `#F8F9FC`
- **Card Background:** Pure White `#FFFFFF`
- **Text:** Deep Navy `#20243A`
- **Muted Text:** Slate `#777D91`
- **Success:** Emerald `#16A36A`
- **Warning:** Amber `#E9A23B`
- **Danger:** Rose `#E05260`
- **Typography:** Inter (Body) + Plus Jakarta Sans (Headings)

---

## 💻 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build production bundle
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.


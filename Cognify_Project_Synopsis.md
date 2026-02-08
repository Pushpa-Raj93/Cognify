# PROJECT REPORT: COGNIFY

## Title of the Project
**COGNIFY: INTELLIGENT STUDENT WELLNESS & ANALYTICS PLATFORM**

---

## Abstract
In the highly competitive academic environment, student well-being is often overlooked in favor of productivity. **Cognify** is a web-based application designed to address this by integrating mental health tracking with academic performance metrics. Unlike standalone tools, Cognify correlates sleep patterns, study hours, and subjective mood to calculate a personalized "Stress Score." This report outlines the development of the system using the MERN stack (MongoDB, Express, React, Node.js), highlighting its capability to provide actionable insights, such as focus timers and wellness recommendations, thereby offering a holistic solution for student success.

---

## Introduction

### Background of the study
Mental health issues among students—such as anxiety, burnout, and sleep deprivation—are rising globally. Traditional methods of managing these issues involve reactive measures like counseling. However, there is a growing need for *proactive* digital tools that allow students to self-monitor their lifestyle choices before they lead to severe stress.

### Importance of the project
Academic success is deeply intertwined with physical and mental health. A student who sleeps 4 hours a day cannot perform optimally, regardless of how many hours they study. This project is important because it visualizes this invisible link, empowering students to make data-driven decisions about their health and study habits.

### Motivation
The primary motivation behind Cognify is the fragmentation of current tools. Students currently use one app for a to-do list, another for meditation, and another for sleep tracking. The motivation was to build a single "Companion App" that understands the context of a student's life—recognizing that "Exam Week" requires different support than "Summer Break."

---

## Problem Statement

### Existing system issues
1.  **Data Silos:** Existing applications store health data and academic data separately, preventing meaningful correlation analysis.
2.  **Generic Feedback:** Most wellness apps provide generic advice (e.g., "Sleep more") without considering the user's specific constraints or schedule.
3.  **Lack of Engagement:** Text-heavy or purely clinical apps fail to engage the younger student demographic.

### Need for the proposed system
There is a critical need for a system that:
1.  **Aggregates** diverse data points (Sleep, Study, Mood).
2.  **Analyzes** the relationship between these points (e.g., "Does low sleep cause my low mood?").
3.  **Acts** on the data by providing real-time tools (Focus Timer) and resources.

---

## Objectives of the Project

### Primary objective
To design and develop a full-stack web application (`Cognify`) that enables students to track, visualize, and analyze their stress and productivity levels in real-time.

### Secondary objectives
1.  To implement a **Stress Calculation Algorithm** that quantifies mental state based on multi-variable inputs.
2.  To create an **Interactive Dashboard** for visualizing trends over time using graphs.
3.  To integrate **Productivity Tools** (Pomodoro Timer) directly into the wellness platform to support active studying.
4.  To ensure **Data Privacy** through secure authentication and local storage protocols.

---

## Scope of the Project

### Inclusions
-   **User Management:** Secure Registration, Login, and Profile management.
-   **Daily Logging:** Interface to input Sleep, Study hours, Workload, and Mood.
-   **Analytics:** Visual cues, charts, and computed "Stress Scores."
-   **Intervention:** Focus Mode (Timer) and Recommendations engine.
-   **Reporting:** Ability to export data as a PDF report.

### Exclusions
-   **IoT Hardware:** The project does not currently integrate with wearable physical sensors (e.g., smartwatches), relying instead on user self-reporting.
-   **Mobile Application:** The scope is limited to a responsive Web Application, not a native mobile app (iOS/Android).

### Target users
The primary target audience is **High School and University Students** who face academic pressure and wish to maintain a balanced lifestyle.

---

## Literature Review

### Summary of related works
1.  **Mood Tracking Apps (e.g., Daylio):** Focus on subjective emotional states. Good for psychology but misses the "Why" (features like study load).
2.  **Productivity Timers (e.g., Forest):** Excellent for gamifying focus but act independently of the user's fatigue levels.
3.  **Fitbit/Health Apps:** Track physiological data (heart rate) but lack the academic context (Exam schedules).

### Research gaps identified
The major gap identified is the **Context Gap**. No existing popular tool effectively answers the question: *"How did my study schedule last week affect my stress level today?"* Cognify fills this gap by bringing these variables into a single analytical engine.

---

## Proposed System

### Overview of the system
Cognify is a web platform built on the **MERN Stack**. It allows users to log their daily activities via a "Daily Check-in." The system processes this data to update a real-time Dashboard. It features a "Focus Mode" to help users study and a "Resources" section for mental health support.

### Advantages over existing system
1.  **Holistic Approach:** Combines productivity and wellness.
2.  **Calculated Insights:** Instead of just showing raw data, it calculates a "Stress Score" to give a simple metric for complex states.
3.  **Gamification:** Use of badges (e.g., "Sleep Guardian") encourages consistent positive behavior, which is often missing in clinical tools.
4.  **Offline Reporting:** The PDF export feature allows usage in professional settings (e.g., showing a counselor).

---

## Methodology

### System architecture
The system follows a **Client-Server Architecture**:
-   **Frontend (Client):** React.js handles the UI, State Management (React Hooks), and API calls (Axios).
-   **Backend (Server):** Node.js/Express.js handles API routing, Business Logic (Stress Algorithm), and Database connections.
-   **Database:** MongoDB allows flexible schema design to store diverse user logs.

### Workflow / Process flow
1.  **Auth:** User Registers/Logins -> Receives JSON Web Token (JWT).
2.  **Input:** User completes "Daily Check-in" -> Data sent to API.
3.  **Process:** Server calculates Stress Score -> Updates Database.
4.  **Output:** Dashboard fetches new data -> Updates Charts/Badges.
5.  **Action:** User enters Focus Mode -> Completes tasks -> Session ends.

### Algorithms / Techniques used
**The Stress Engine Algorithm:**
The system uses a weighted rule-based algorithm:
-   *Base Score:* Derived from Workload (High/Med/Low).
-   *Sleep Penalty:* Exponential increase in stress if sleep < 6 hours.
-   *Mood Buffer:* High mood reduces the total stress score.
-   *Formula:* `Score = (WorkloadVal * 0.3) + (ExamProx * 0.2) + (SleepDeficit * 1.5) - (Mood * 2)` (simplified representation).

---

## Tools & Technologies

### Programming languages
-   **JavaScript (ES6+)**: Used for both Frontend (React) and Backend (Node.js).
-   **HTML5 / CSS3**: Used for structure and styling (Glassmorphism design).

### Software tools
-   **VS Code**: Integrated Development Environment.
-   **Postman**: For API testing and debugging.
-   **Git/GitHub**: For version control.

### Database / Frameworks
-   **MongoDB**: NoSQL Database for storing user logs.
-   **React.js**: Frontend library for building the user interface.
-   **Express.js**: Backend web framework.
-   **Node.js**: JavaScript runtime environment.
-   **Vite**: Build tool for fast frontend development.
-   **Framer Motion**: For UI animations.

---

## Conclusion
Cognify demonstrates that student wellness monitoring can be engaging, data-driven, and integrated seamlessly into daily study routines. By moving beyond simple tracking to provide *context-aware insights*, the system helps students identify burnout triggers early. The successful implementation of features like the Stress Algorithm, Focus Mode, and PDF Reporting highlights the potential of web technologies to solve real-world personal health problems.

---

## References
1.  Beitz, J. M. (2020). *Stress and Burnout in Nursing Students*. Springer Publishing.
2.  MERN Stack Documentation (MongoDB, Express, React, Node).
3.  *The Pomodoro Technique*. Cirillo, F. (2006).
4.  World Health Organization (WHO) - Guidelines on physical activity and sedentary behaviour.
5.  React.js and Material UI Design Principles.

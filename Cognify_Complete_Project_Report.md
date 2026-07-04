# COGNIFY â€“ INTELLIGENT STUDENT WELLNESS & ANALYTICS PLATFORM

## A Microservices-Based Full-Stack Web Application

---

### Submitted in partial fulfillment of the requirements for the degree of
### Master of Computer Applications (MCA)

---

**Project By:** Pushpa Raj

**Academic Year:** 2025â€“2026

---

## CERTIFICATE

This is to certify that the project report entitled **"Cognify â€“ Intelligent Student Wellness & Analytics Platform"** is a bonafide record of work carried out by **Pushpa Raj** under the guidance and supervision of the Department of Computer Applications. This project has been submitted in partial fulfillment of the requirements for the award of the degree of **Master of Computer Applications (MCA)**.

---

## DECLARATION

I hereby declare that the project report entitled **"Cognify â€“ Intelligent Student Wellness & Analytics Platform"** submitted to the Department of Computer Applications is a record of an original work done by me under the guidance of the faculty, and this project work has not been submitted for any other degree or diploma.

**Place:**
**Date:**
**Signature of the Student**

---

## ACKNOWLEDGEMENT

I would like to express my sincere gratitude to all those who have contributed to the successful completion of this project.

First and foremost, I thank my project guide and faculty members for their invaluable guidance, constant encouragement, and constructive suggestions throughout the development of this project. Their expertise in software engineering and microservices architecture played a pivotal role in shaping this project.

I am also grateful to the Head of the Department and all teaching and non-teaching staff for providing the necessary infrastructure, laboratory facilities, and academic environment that supported the timely completion of this project.

I extend my heartfelt thanks to my family and friends for their continuous moral support and motivation throughout this academic endeavor.

Finally, I acknowledge the contributions of the open-source development community, whose libraries, frameworks, and tools formed the technological backbone of this project.

---

## ABSTRACT

In today's competitive academic environment, students face unprecedented levels of stress due to demanding curricula, tight examination schedules, sleep deprivation, and excessive study workloads. Despite the growing acknowledgment of mental health issues among students, there exists a significant gap in the availability of intelligent, data-driven tools specifically designed for academic wellness monitoring.

**Cognify** is an Intelligent Student Wellness and Analytics Platform designed to address this challenge. Built using a modern **Microservices Architecture**, the platform enables students to log daily wellness parameters â€” including study hours, sleep duration, workload intensity, examination proximity, and mood â€” and automatically calculates a comprehensive **Stress Score** using a proprietary multi-factor stress analysis algorithm.

The system comprises four independent microservices: an **API Gateway** for request routing, an **Auth Service** for secure user authentication, a **Wellness Service** for stress analysis and recommendation generation, and a **User Service** for device management. All services communicate through RESTful APIs and share a common MongoDB Atlas database.

The frontend is built using **React.js** with modern UI/UX patterns including glassmorphism design, responsive layouts, and real-time data visualization through interactive charts. Key features include a wellness dashboard with trend analytics, AI-driven personalized recommendations, a Pomodoro-based Focus Mode, breathing exercises for immediate stress relief, multi-device management, and exportable PDF wellness reports.

The platform demonstrates the practical application of microservices decomposition, API gateway pattern, JWT-based distributed authentication, and modern frontend engineering in building scalable, maintainable healthcare applications.

**Keywords:** Microservices Architecture, Student Wellness, Stress Analysis, React.js, Node.js, MongoDB, API Gateway, JWT Authentication, Data Visualization, Mental Health Technology

---

## TABLE OF CONTENTS

| Chapter | Title | Page |
|---------|-------|------|
| | Certificate | i |
| | Declaration | ii |
| | Acknowledgement | iii |
| | Abstract | iv |
| | Table of Contents | v |
| | List of Figures | viii |
| | List of Tables | ix |
| 1 | Introduction | 1 |
| 1.1 | Overview | 1 |
| 1.2 | Problem Statement | 2 |
| 1.3 | Motivation | 3 |
| 1.4 | Objectives | 4 |
| 1.5 | Scope of the Project | 5 |
| 1.6 | Organization of the Report | 6 |
| 2 | Literature Survey | 7 |
| 2.1 | Existing Systems and Their Limitations | 7 |
| 2.2 | Comparison with Existing Systems | 10 |
| 2.3 | Microservices vs Monolithic Architecture | 12 |
| 2.4 | Technology Review | 14 |
| 3 | System Analysis | 17 |
| 3.1 | Feasibility Study | 17 |
| 3.2 | Requirement Analysis | 19 |
| 3.3 | Functional Requirements | 20 |
| 3.4 | Non-Functional Requirements | 22 |
| 3.5 | Use Case Analysis | 23 |
| 4 | System Design | 26 |
| 4.1 | High-Level Architecture | 26 |
| 4.2 | Microservices Architecture Design | 28 |
| 4.3 | API Gateway Design Pattern | 31 |
| 4.4 | Database Design | 33 |
| 4.5 | API Design | 36 |
| 4.6 | Stress Analysis Algorithm Design | 39 |
| 4.7 | Recommendation Engine Design | 42 |
| 4.8 | Frontend Component Architecture | 44 |
| 4.9 | Security Architecture | 47 |
| 5 | Implementation | 49 |
| 5.1 | Development Environment Setup | 49 |
| 5.2 | API Gateway Implementation | 50 |
| 5.3 | Auth Service Implementation | 52 |
| 5.4 | Wellness Service Implementation | 54 |
| 5.5 | User Service Implementation | 57 |
| 5.6 | Frontend Implementation | 59 |
| 5.7 | Stress Analysis Algorithm | 62 |
| 5.8 | Recommendation Engine | 65 |
| 5.9 | Data Visualization | 67 |
| 5.10 | Focus Mode and Productivity Tools | 69 |
| 6 | Testing | 71 |
| 6.1 | Testing Strategy | 71 |
| 6.2 | Unit Testing | 72 |
| 6.3 | Integration Testing | 73 |
| 6.4 | API Testing | 74 |
| 6.5 | End-to-End Testing | 76 |
| 6.6 | Test Results | 77 |
| 7 | Results and Discussion | 79 |
| 7.1 | Screenshots and Walkthrough | 79 |
| 7.2 | Performance Analysis | 83 |
| 7.3 | Comparison with Objectives | 85 |
| 8 | Conclusion and Future Scope | 87 |
| 8.1 | Conclusion | 87 |
| 8.2 | Limitations | 88 |
| 8.3 | Future Enhancements | 89 |
| | References | 91 |
| | Appendix A: Project Structure | 93 |
| | Appendix B: API Documentation | 95 |
| | Appendix C: Installation Guide | 98 |

---

## LIST OF FIGURES

| Figure No. | Title | Page |
|------------|-------|------|
| 1.1 | Student Stress Statistics Overview | 2 |
| 3.1 | Use Case Diagram | 23 |
| 3.2 | Activity Diagram â€“ User Registration | 24 |
| 3.3 | Activity Diagram â€“ Stress Analysis Flow | 25 |
| 4.1 | High-Level System Architecture | 26 |
| 4.2 | Microservices Architecture Diagram | 28 |
| 4.3 | API Gateway Routing Diagram | 31 |
| 4.4 | Database Schema â€“ Entity Relationship Diagram | 33 |
| 4.5 | Sequence Diagram â€“ User Authentication | 36 |
| 4.6 | Sequence Diagram â€“ Stress Entry Flow | 37 |
| 4.7 | Stress Score Calculation Flowchart | 39 |
| 4.8 | Recommendation Decision Tree | 42 |
| 4.9 | Frontend Component Hierarchy | 44 |
| 4.10 | JWT Authentication Flow | 47 |
| 7.1 | Landing Page Screenshot | 79 |
| 7.2 | Dashboard Screenshot | 80 |
| 7.3 | Daily Check-in Page | 81 |
| 7.4 | Recommendations Page | 81 |
| 7.5 | Journal History Page | 82 |
| 7.6 | Focus Mode Page | 82 |
| 7.7 | Profile and Device Management | 83 |

## LIST OF TABLES

| Table No. | Title | Page |
|-----------|-------|------|
| 2.1 | Comparison of Existing Wellness Platforms | 10 |
| 2.2 | Monolithic vs Microservices Comparison | 12 |
| 3.1 | Functional Requirements Specification | 20 |
| 3.2 | Non-Functional Requirements | 22 |
| 4.1 | Microservices Port Allocation | 29 |
| 4.2 | API Endpoint Documentation | 36 |
| 4.3 | Stress Factor Weight Distribution | 40 |
| 4.4 | Stress Level Classification | 41 |
| 6.1 | Test Case Results Summary | 77 |
| 7.1 | Performance Metrics | 83 |

---

# CHAPTER 1: INTRODUCTION

## 1.1 Overview

The rapid pace of modern education has placed extraordinary demands on students worldwide. Academic environments today are characterized by intense competition, heavy coursework, tight examination schedules, and the constant pressure to perform. In this context, student wellness â€” encompassing mental health, physical well-being, stress levels, sleep quality, and overall life balance â€” has emerged as a critical concern for educational institutions, healthcare providers, and policymakers alike.

Research conducted by the American College Health Association (ACHA) in 2023 revealed that approximately 63% of college students experienced overwhelming anxiety, while 44% reported feeling so depressed that it was difficult to function. The World Health Organization (WHO) further estimates that depression is the leading cause of disability among youth aged 15â€“29 globally. These statistics underscore the urgent need for technology-driven interventions that can help students monitor, understand, and manage their wellness proactively.

**Cognify** â€” the Intelligent Student Wellness and Analytics Platform â€” is a comprehensive, full-stack web application designed specifically to address this gap. The platform enables students to log their daily wellness parameters, including study hours, sleep duration, workload intensity, proximity to examinations, and self-reported mood levels. Using a proprietary multi-factor stress analysis algorithm, Cognify computes a standardized Stress Score (on a 0â€“100 scale) and classifies the student's stress level as Low, Moderate, or High.

Beyond mere tracking, Cognify provides actionable, personalized recommendations based on the student's current wellness state, a Pomodoro-based Focus Mode for enhanced productivity, guided breathing exercises for immediate stress relief, interactive trend visualizations through charts, exportable PDF wellness reports, and comprehensive multi-device session management.

The platform is built using a modern **Microservices Architecture**, decomposing the backend into four independent services â€” API Gateway, Authentication Service, Wellness Service, and User Service â€” each with its own server, route handlers, and business logic, while sharing a common MongoDB Atlas cloud database. The frontend is developed using React.js with a premium glassmorphism dark-theme design and smooth animations powered by Framer Motion.

## 1.2 Problem Statement

Students in higher education face a multifaceted wellness crisis that is often invisible until it reaches critical levels. The primary challenges include:

**1. Lack of Self-Awareness:** Most students are unaware of their actual stress levels. They may feel "generally stressed" but cannot quantify or track how their stress fluctuates over time in response to specific academic triggers such as exam proximity, sleep deprivation, or excessive study hours.

**2. Absence of Data-Driven Tools:** While generic mental health applications exist (such as Headspace, Calm, and Moodpath), these tools are not designed for academic contexts. They do not correlate stress with academic factors like exam schedules, study loads, or assignment deadlines. There is a significant lack of platforms that combine academic workflow data with wellness monitoring.

**3. Reactive Rather Than Proactive Approach:** Current student support systems (counseling centers, helplines) are reactive â€” students must recognize they need help and seek it. There is no automated system that detects early warning signs (e.g., declining sleep, increasing study hours with diminishing returns, deteriorating mood) and provides preemptive guidance.

**4. No Integrated Productivity-Wellness Solution:** Students often use separate apps for productivity (timers, task managers) and wellness (meditation, mood tracking). This fragmentation means there is no holistic view of how productivity habits impact wellness and vice versa.

**5. Privacy Concerns with Cloud-Based Solutions:** Many existing mental health platforms require users to share sensitive personal data with third-party companies, raising significant privacy and trust concerns, particularly among students who may be hesitant to create digital records of their mental health struggles.

**6. Scalability Limitations of Monolithic Applications:** Traditional monolithic applications face challenges in scaling individual components independently. If the stress analysis engine requires more computational resources, the entire application must be scaled, wasting resources on components that do not need additional capacity.

The research question driving this project is: *How can we design and implement a scalable, microservices-based wellness platform that combines academic-context stress analysis with personalized recommendations, productivity tools, and data visualization to help students proactively manage their well-being?*

## 1.3 Motivation

The motivation for developing Cognify stems from several converging factors:

**Personal Academic Experience:** As a student pursuing a Master of Computer Applications degree, the developer has firsthand experience with the stress, sleep deprivation, and academic pressure that characterize higher education. The project represents a direct attempt to solve a personally felt problem.

**Technological Opportunity:** The maturation of microservices architecture patterns, cloud-native databases (MongoDB Atlas), modern JavaScript frameworks (React.js, Node.js, Express.js), and sophisticated data visualization libraries (Recharts) has made it feasible to build a production-grade, scalable wellness platform as an academic project.

**Academic Relevance:** The project provides an excellent opportunity to demonstrate mastery of advanced software engineering concepts including microservices decomposition, API gateway patterns, distributed authentication using JWT, proxy middleware, RESTful API design, responsive frontend engineering, and database modeling â€” all of which are critical competencies for a Master's-level graduate.

**Social Impact:** By providing students with a free, accessible, privacy-respecting tool for wellness monitoring, the project has the potential to make a meaningful positive impact on student mental health at scale.

**Industry Alignment:** The microservices architecture used in Cognify mirrors the architectural patterns employed by leading technology companies (Netflix, Amazon, Uber). Building this project provides practical, industry-relevant experience.

## 1.4 Objectives

The primary objectives of the Cognify project are as follows:

1. **Design and develop a Microservices Architecture** consisting of an API Gateway, Authentication Service, Wellness Service, and User Service, each operating as an independent Node.js application with its own server and routing logic.

2. **Implement a multi-factor Stress Analysis Algorithm** that processes five input parameters (study hours, sleep duration, workload intensity, exam proximity, and mood) to compute a normalized Stress Score on a 0â€“100 scale with contextual classification.

3. **Build a Recommendation Engine** that generates personalized, actionable wellness suggestions based on the computed stress profile, targeting specific problem areas identified by the analysis.

4. **Develop a responsive, premium-quality frontend** using React.js with glassmorphism design aesthetics, smooth animations, interactive data visualizations, and an intuitive user experience.

5. **Implement secure JWT-based authentication** with multi-device session management, device tracking, and the ability to remotely log out from specific devices.

6. **Create a comprehensive Dashboard** with real-time trend analytics displaying stress, sleep, and study patterns over time through interactive area charts and summary statistics.

7. **Build integrated productivity tools** including a Pomodoro-based Focus Mode timer with task management and guided breathing exercises for immediate stress relief.

8. **Enable data portability** through exportable PDF wellness reports containing complete journal history with all tracked parameters.

9. **Demonstrate API Gateway pattern** for routing requests from a single entry point to appropriate microservices while maintaining transparent operation for the frontend client.

10. **Ensure data integrity** across microservices by using a shared MongoDB Atlas database with consistent schema definitions across services.

## 1.5 Scope of the Project

**In Scope:**

The Cognify platform encompasses the following functional areas within its current scope:

- User registration and authentication with JWT tokens and 7-day expiry
- Multi-device login tracking with device fingerprinting (browser, OS, IP)
- Daily wellness check-in with 6 parameters (study hours, sleep hours, workload, exam proximity, mood, personal note)
- Automatic stress score calculation using weighted multi-factor algorithm
- Stress level classification (Low: 0â€“30, Moderate: 31â€“60, High: 61â€“100)
- Context detection (e.g., "Severe Sleep Deprivation", "Immediate Exam Pressure")
- Personalized recommendation generation with categorized suggestions
- Interactive dashboard with area charts showing 30-day trends
- 7-day rolling average calculations for key metrics
- Complete journal history with chronological entry display
- PDF report generation and download
- Pomodoro timer (25-minute focus / 5-minute break cycles)
- Session task management (add, complete, remove tasks)
- Guided breathing exercise modal (4-4-4 box breathing)
- Wellness resource directory with emergency contacts
- Device management (view, rename, remove, set primary, remote logout)
- API Gateway with health monitoring for all services
- Responsive design supporting desktop browsers

**Out of Scope:**

- Native mobile applications (iOS/Android)
- Integration with wearable devices (smartwatches, fitness bands)
- Machine learning-based predictive stress modeling
- Real-time peer comparison or social features
- Multi-language internationalization
- Institution-level administrative dashboards
- Push notifications and email alerts
- Integration with learning management systems (LMS)

## 1.6 Organization of the Report

This report is organized into eight chapters, each covering a distinct aspect of the Cognify project:

**Chapter 1 â€“ Introduction:** Provides an overview of the project, the problem being addressed, the motivation, project objectives, scope, and report organization.

**Chapter 2 â€“ Literature Survey:** Reviews existing wellness platforms and their limitations, compares monolithic and microservices architectures, and surveys the technologies used in the project.

**Chapter 3 â€“ System Analysis:** Presents the feasibility study, detailed requirement analysis including functional and non-functional requirements, and use case modeling.

**Chapter 4 â€“ System Design:** Covers the high-level architecture, microservices design, API gateway pattern, database schema design, API specifications, stress analysis algorithm design, recommendation engine logic, frontend component architecture, and security mechanisms.

**Chapter 5 â€“ Implementation:** Describes the actual implementation of each microservice, the frontend application, the stress analysis algorithm, recommendation engine, data visualization, and productivity tools.

**Chapter 6 â€“ Testing:** Documents the testing strategy, individual test cases for unit testing, integration testing, API testing, and end-to-end testing, along with test results.

**Chapter 7 â€“ Results and Discussion:** Presents screenshots of the working application, performance analysis, and evaluates the project against its stated objectives.

**Chapter 8 â€“ Conclusion and Future Scope:** Summarizes the project achievements, acknowledges limitations, and proposes future enhancements.

---

# CHAPTER 2: LITERATURE SURVEY

## 2.1 Existing Systems and Their Limitations

A comprehensive review of existing student wellness and mental health platforms was conducted to understand the current landscape and identify opportunities for innovation. The following systems were analyzed:

### 2.1.1 Headspace

Headspace is one of the most popular meditation and mindfulness applications globally, with over 70 million downloads. It offers guided meditation sessions, sleep sounds, and short mindfulness exercises. The platform uses animated guides to teach users meditation techniques.

**Limitations in Academic Context:**
- Does not track academic-specific stressors (exam schedules, study hours, workload)
- No stress quantification or scoring mechanism
- Cannot correlate meditation habits with academic performance metrics
- Subscription-based premium model limits accessibility for students
- No data visualization or trend analysis for personal growth tracking
- Generic recommendations not tailored to academic lifestyles

### 2.1.2 Calm

Calm is another leading mental health application that focuses on meditation, sleep stories, breathing exercises, and masterclasses. It features celebrity-narrated sleep stories and has been endorsed by numerous healthcare organizations.

**Limitations in Academic Context:**
- Similar to Headspace, it lacks academic wellness monitoring
- No input mechanism for study-related parameters
- Premium pricing model ($70/year) is prohibitive for many students
- No personalized recommendations based on academic stress patterns
- Cannot detect context such as exam periods or assignment deadlines
- Monolithic architecture limits scalability for institutional deployment

### 2.1.3 Daylio â€“ Mood and Journal Tracker

Daylio allows users to track their mood and activities through a simple, icon-based interface without requiring writing. Users select their mood (from a scale of faces) and tag activities they performed that day. The app generates statistics and charts over time.

**Limitations in Academic Context:**
- Mood tracking is entirely manual and subjective
- No algorithmic stress calculation â€” only records user-reported mood
- Activity categories are generic (sports, shopping, etc.), not academic
- No recommendation engine â€” purely a logging tool
- No built-in productivity features (timers, task management)
- Data remains local to the device with no cloud synchronization
- Monolithic mobile-only application

### 2.1.4 Moodpath (Now MindDoc)

Moodpath is a mental health companion app that asks users research-backed questions over a two-week period to assess emotional well-being. It generates mental health assessments that can be shared with healthcare professionals.

**Limitations in Academic Context:**
- Designed for clinical assessment, not daily academic wellness monitoring
- Fixed two-week assessment cycle is too rigid for daily use
- Does not incorporate academic parameters (study hours, exam proximity)
- No real-time stress scoring or trend visualization
- Cannot generate on-demand recommendations
- No productivity tools integration
- Requires clinical interpretation of results

### 2.1.5 Student Stress Management Apps (Generic)

Various smaller applications in app stores claim to offer student stress management, but most are simple checklists, breathing timers, or quote generators without any analytical depth. They typically lack:

- Backend infrastructure for data persistence
- Multi-device synchronization
- Algorithmic wellness analysis
- Personalized recommendation systems
- Modern software architecture patterns
- Data visualization capabilities

## 2.2 Comparison with Existing Systems

The following table presents a comprehensive comparison between Cognify and existing wellness platforms across key features and capabilities:

| Feature | Headspace | Calm | Daylio | MindDoc | Cognify |
|---------|-----------|------|--------|---------|---------|
| Academic Stress Tracking | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Quantitative Stress Score | âœ— | âœ— | âœ— | Partial | âœ“ |
| Study Hours Monitoring | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Sleep Pattern Analysis | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Exam Proximity Tracking | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Personalized Recommendations | Generic | Generic | âœ— | Clinical | Context-Aware |
| Trend Visualization (Charts) | âœ— | âœ— | Basic | âœ— | Advanced |
| Pomodoro Focus Timer | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Breathing Exercises | âœ“ | âœ“ | âœ— | âœ— | âœ“ |
| PDF Report Export | âœ— | âœ— | âœ— | âœ“ | âœ“ |
| Multi-Device Management | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Microservices Architecture | âœ— | âœ— | âœ— | âœ— | âœ“ |
| Free and Open Source | âœ— | âœ— | Freemium | Freemium | âœ“ |
| Web-Based (No Install) | âœ— | âœ— | âœ— | âœ— | âœ“ |

As the table demonstrates, Cognify is the only platform that combines academic-context stress analysis with personalized recommendations, productivity tools, advanced data visualization, and a modern microservices architecture â€” all available as a free, web-based application.

## 2.3 Microservices vs Monolithic Architecture

A critical architectural decision in the Cognify project was the choice between a monolithic and microservices architecture. This section provides a detailed comparative analysis of both approaches.

### 2.3.1 Monolithic Architecture

In a monolithic architecture, the entire application is built as a single, unified unit. All components â€” authentication, business logic, data access, and API endpoints â€” reside within a single codebase, share a single process, and are deployed as a single artifact.

**Characteristics:**
- Single codebase and deployment unit
- Shared memory space and database connections
- Tightly coupled components
- Single point of failure
- Vertical scaling (adding more resources to a single server)

**Advantages:**
- Simpler initial development and deployment
- Easier debugging and testing (single process)
- No inter-service communication overhead
- Lower operational complexity

**Disadvantages:**
- Difficult to scale individual components independently
- Technology lock-in (entire application uses same tech stack)
- Longer deployment cycles (entire application must be redeployed for any change)
- Increasing complexity as the codebase grows
- Single point of failure affects the entire application

### 2.3.2 Microservices Architecture

In a microservices architecture, the application is decomposed into small, independent services, each responsible for a specific business capability. Each service runs in its own process, has its own database (or shares one), and communicates with other services over network protocols.

**Characteristics:**
- Multiple independent codebases and deployment units
- Each service owns its own data and business logic
- Loosely coupled components
- Independent failure domains
- Horizontal scaling (adding more instances of specific services)

**Advantages:**
- Independent deployment and scaling of services
- Technology diversity (each service can use different technologies)
- Fault isolation (failure of one service doesn't crash others)
- Better alignment with team organization (Conway's Law)
- Easier maintenance of smaller codebases
- Supports continuous delivery and DevOps practices

**Disadvantages:**
- Higher operational complexity
- Network latency for inter-service communication
- Data consistency challenges across services
- Requires sophisticated monitoring and logging
- More complex testing (integration, contract, end-to-end)

### 2.3.3 Why Microservices for Cognify

The decision to adopt microservices architecture for Cognify was driven by the following factors:

1. **Independent Scalability:** The stress analysis engine (Wellness Service) may require more computational resources during peak usage (examination periods) compared to the Authentication Service. Microservices allow scaling each service independently.

2. **Fault Isolation:** If the Device Management service experiences issues, users can still log stress entries and view their dashboard. In a monolithic architecture, a single failure could bring down the entire application.

3. **Academic Demonstration:** The project serves as an academic submission demonstrating mastery of advanced software engineering concepts. Microservices architecture is one of the most sought-after skills in the contemporary software industry.

4. **Development Flexibility:** Each service can be developed, tested, and deployed independently, enabling a more modular development workflow.

5. **Real-World Alignment:** Industry leaders like Netflix, Amazon, and Uber have demonstrated the effectiveness of microservices in building scalable, reliable applications. Using this architecture provides practical, industry-relevant experience.

## 2.4 Technology Review

### 2.4.1 Node.js

Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 JavaScript engine. It uses an event-driven, non-blocking I/O model that makes it ideal for building scalable network applications.

**Why Node.js for Cognify:** Node.js was selected for the backend because of its event-driven architecture, which is well-suited for handling multiple concurrent API requests from the gateway to microservices. The JavaScript ecosystem also allows code sharing between frontend and backend, and the npm package manager provides access to thousands of battle-tested libraries.

### 2.4.2 Express.js

Express.js is the most popular web application framework for Node.js. It provides a minimal and flexible set of features for building web applications and APIs, including robust routing, middleware support, and template rendering.

**Why Express.js for Cognify:** Express.js provides the routing and middleware infrastructure needed for each microservice. Its lightweight nature means each service has minimal overhead, and its middleware architecture aligns perfectly with cross-cutting concerns like authentication and CORS handling.

### 2.4.3 MongoDB Atlas

MongoDB is a document-oriented NoSQL database that stores data in flexible, JSON-like BSON documents. MongoDB Atlas is the fully managed cloud database service provided by MongoDB Inc.

**Why MongoDB for Cognify:** MongoDB's document model naturally maps to the wellness entry data structure (nested objects, arrays of recommendations). The flexible schema allows evolving the data model without database migrations. MongoDB Atlas provides a free tier with 512MB storage, automatic backups, and global availability â€” ideal for an academic project.

### 2.4.4 React.js

React.js is a JavaScript library for building user interfaces, developed by Facebook (Meta). It uses a component-based architecture where the UI is composed of reusable, self-contained components that manage their own state.

**Why React.js for Cognify:** React's component architecture maps naturally to Cognify's modular UI (Dashboard, AddEntry, History, etc.). The virtual DOM provides efficient rendering for data-heavy pages like the dashboard with charts. The rich ecosystem (React Router, Recharts, Framer Motion) provides all required UI capabilities.

### 2.4.5 Additional Technologies

- **Mongoose:** Object Data Modeling (ODM) library for MongoDB, providing schema validation and middleware hooks for data processing.
- **JSON Web Tokens (JWT):** Industry-standard token format for stateless authentication across distributed microservices.
- **bcrypt.js:** Password hashing library implementing the bcrypt algorithm with configurable salt rounds for secure credential storage.
- **http-proxy-middleware:** Middleware for proxying HTTP requests, used in the API Gateway to route requests to appropriate microservices.
- **Recharts:** React-based charting library built on D3.js for creating interactive, responsive data visualizations.
- **Framer Motion:** Production-ready animation library for React, providing declarative animations and gesture handling.
- **Vite:** Next-generation frontend build tool offering instant hot module replacement and optimized production builds.
- **jsPDF:** Client-side PDF generation library for creating downloadable wellness reports.
- **Lucide React:** Modern icon library providing consistent, customizable SVG icons.
- **ua-parser-js:** User agent parser library for extracting browser, OS, and device information for device management.

---

# CHAPTER 3: SYSTEM ANALYSIS

## 3.1 Feasibility Study

Before commencing development, a comprehensive feasibility study was conducted to evaluate the project's viability across four dimensions: technical, economic, operational, and schedule feasibility.

### 3.1.1 Technical Feasibility

Technical feasibility assesses whether the required technologies, tools, and expertise are available to successfully develop and deploy the system.

**Assessment:**

The Cognify platform relies entirely on open-source, well-documented technologies. Node.js and Express.js are mature server-side technologies used by organizations including PayPal, Netflix, and NASA. React.js is the most widely used frontend framework, powering applications for Facebook, Instagram, and Airbnb. MongoDB Atlas offers a free cloud tier sufficient for the project's data requirements.

The microservices architecture pattern is well-established with extensive documentation, community support, and proven design patterns. The http-proxy-middleware library, used in the API Gateway, is maintained by Chimurai and supports the latest Express.js versions with millions of weekly downloads.

All development can be performed on a standard personal computer without specialized hardware. The developer possesses working knowledge of JavaScript, Node.js, React.js, and MongoDB through coursework and prior projects.

**Conclusion:** The project is technically feasible. All required technologies are mature, freely available, well-documented, and within the developer's competence.

### 3.1.2 Economic Feasibility

Economic feasibility evaluates the costs associated with developing, deploying, and maintaining the system.

**Cost Analysis:**

| Item | Cost |
|------|------|
| Node.js Runtime | Free (Open Source, MIT License) |
| Express.js Framework | Free (Open Source, MIT License) |
| React.js Library | Free (Open Source, MIT License) |
| MongoDB Atlas (M0 Free Tier) | Free (512MB storage, shared cluster) |
| VS Code IDE | Free (Open Source, MIT License) |
| Git Version Control | Free (Open Source, GPL v2) |
| npm Package Manager | Free (included with Node.js) |
| Development Hardware | Already available (personal laptop) |
| Internet Connectivity | Already available (academic network) |
| Domain/Hosting | Not required (local deployment for academic submission) |
| **Total Development Cost** | **â‚¹0 (Zero)** |

**Conclusion:** The project has zero direct financial cost, as all technologies are open-source and free. This makes it economically feasible and highly accessible for replication by other students or institutions.

### 3.1.3 Operational Feasibility

Operational feasibility assesses whether the system will be accepted and effectively used by its target users (students).

**Assessment:**

The target user base (college students) is inherently technology-savvy and comfortable with web applications. The platform's interface uses familiar design patterns (forms, dashboards, charts) that require no specialized training. The daily check-in process takes less than 60 seconds, minimizing friction.

The system provides immediate value â€” students see their Stress Score and receive personalized recommendations within seconds of submitting an entry. The trend visualization on the dashboard provides ongoing motivation to continue logging data.

The integrated productivity tools (Focus Mode, Breathing Exercises) provide immediate utility beyond wellness tracking, increasing the platform's stickiness.

**Conclusion:** The project is operationally feasible. The target audience is well-suited to adopt web-based tools, and the system provides immediate, tangible value with minimal learning curve.

### 3.1.4 Schedule Feasibility

Schedule feasibility evaluates whether the project can be completed within the available timeframe.

**Project Timeline:**

| Phase | Duration | Activities |
|-------|----------|------------|
| Requirements & Analysis | 1 week | Literature survey, requirements gathering, use case modeling |
| System Design | 1 week | Architecture design, database schema, API specification, algorithm design |
| Backend Development (Monolith) | 2 weeks | Models, controllers, routes, middleware, stress engine |
| Frontend Development | 2 weeks | React components, pages, state management, data visualization |
| Microservices Migration | 1 week | Service decomposition, API Gateway, testing |
| Testing & Debugging | 1 week | Unit, integration, E2E testing, bug fixes |
| Documentation & Report | 1 week | Project report, API documentation, installation guide |
| **Total Duration** | **9 weeks** | |

**Conclusion:** The project is schedule-feasible within a single academic semester.

## 3.2 Requirement Analysis

Requirement analysis was conducted through multiple techniques to ensure comprehensive coverage of user needs:

**1. Self-Reflection:** As a student, the developer identified personal pain points related to stress management, sleep tracking, and academic productivity. This firsthand experience provided authentic requirements grounded in real usage scenarios.

**2. Peer Interviews:** Informal discussions with fellow MCA students revealed common challenges including difficulty quantifying stress, lack of awareness about sleep-study correlations, and desire for integrated productivity tools.

**3. Literature Review:** Analysis of academic papers on student mental health identified key factors contributing to academic stress: sleep deprivation, excessive study hours, workload accumulation, examination pressure, and mood deterioration.

**4. Competitive Analysis:** Review of existing wellness applications (documented in Chapter 2) identified gaps in academic-context features, stress quantification, and architectural sophistication.

## 3.3 Functional Requirements

The following functional requirements were identified and categorized by service domain:

### Authentication Module (Auth Service - FR01 to FR04)

**FR01 â€“ User Registration:** The system shall allow new users to create an account by providing their full name, email address, password, and optional device name. The system shall hash the password using bcrypt with 12 salt rounds before storage. The system shall reject duplicate email addresses with an appropriate error message.

**FR02 â€“ User Login:** The system shall authenticate users by verifying their email and password against stored credentials. Upon successful authentication, the system shall issue a JSON Web Token (JWT) with a 7-day expiration period containing the user ID, role, and device ID.

**FR03 â€“ Device Fingerprinting:** The system shall automatically detect and record the user's device information (browser name, operating system, device type, IP address) during registration and login using the User-Agent header.

**FR04 â€“ Session Management:** The system shall store the JWT token and user data in the browser's localStorage. The system shall protect all authenticated routes by verifying the JWT token in the Authorization header.

### Wellness Module (Wellness Service - FR05 to FR10)

**FR05 â€“ Daily Check-in:** The system shall provide a form for users to submit daily wellness data including: study hours (decimal, step 0.5), sleep hours (decimal, step 0.5), workload intensity (low/medium/high dropdown), days until next exam (integer), mood (1â€“5 scale with clickable buttons), and an optional personal note.

**FR06 â€“ Stress Score Calculation:** Upon submission of a wellness entry, the system shall automatically calculate a Stress Score (0â€“100) using a weighted multi-factor algorithm that considers sleep deprivation, study overload, workload intensity, exam proximity, and mood impact.

**FR07 â€“ Stress Level Classification:** The system shall classify the computed Stress Score into three levels: Low (0â€“30), Moderate (31â€“60), and High (61â€“100). The system shall also detect and label specific stress contexts (e.g., "Severe Sleep Deprivation", "Immediate Exam Pressure").

**FR08 â€“ Recommendation Generation:** The system shall generate personalized recommendations based on the wellness entry data and computed stress profile. Recommendations shall be categorized (Relaxation, Sleep, Study, Wellness, General) and include a title, description, and analytical reason.

**FR09 â€“ Dashboard Statistics:** The system shall display a dashboard showing: current stress level and score, 7-day rolling average for sleep and study hours, exam readiness status, stress-vs-sleep trend chart (last 30 entries), and latest personalized recommendations.

**FR10 â€“ Journal History:** The system shall display a chronological list of all past wellness entries showing date, time, mood, sleep hours, study hours, stress score, detected context, and personal notes. The system shall provide a PDF export function for the complete journal history.

### User Module (User Service - FR11 to FR15)

**FR11 â€“ View Devices:** The system shall display a list of all devices from which the user has logged in, showing device name, browser, operating system, IP address, last login time, and active status.

**FR12 â€“ Remove Device:** The system shall allow users to remove a device from their device list. Removal shall not affect the user's current session on other devices.

**FR13 â€“ Rename Device:** The system shall allow users to assign a custom name to any registered device for easy identification.

**FR14 â€“ Set Primary Device:** The system shall allow users to designate one device as their primary device, visually distinguished in the device list.

**FR15 â€“ Remote Logout:** The system shall allow users to remotely deactivate a specific device session or log out from all devices except the current one.

### Productivity Module (Frontend - FR16 to FR18)

**FR16 â€“ Focus Mode Timer:** The system shall provide a Pomodoro-based focus timer with 25-minute focus sessions and 5-minute break intervals. The timer shall automatically alternate between focus and break modes. Users shall be able to start, pause, and reset the timer.

**FR17 â€“ Session Tasks:** The system shall allow users to add, complete (toggle), and remove tasks associated with their current focus session. Tasks shall be displayed as a checklist with visual completion indicators.

**FR18 â€“ Breathing Exercises:** The system shall provide a guided breathing exercise (4-4-4 box breathing) with an animated visual guide that expands during inhalation and contracts during exhalation. The exercise shall be accessible from the navigation bar at any time.

## 3.4 Non-Functional Requirements

**NFR01 â€“ Performance:** The API Gateway shall route requests to microservices with less than 50ms added latency. Dashboard data shall load within 2 seconds on a standard broadband connection. The stress calculation algorithm shall complete within 10ms per entry.

**NFR02 â€“ Security:** All passwords shall be hashed using bcrypt with a minimum of 12 salt rounds. All authenticated API endpoints shall require a valid JWT token. The JWT secret shall be stored in environment variables, never hardcoded.

**NFR03 â€“ Availability:** Each microservice shall operate independently. The failure of one service shall not cause other services to become unavailable. The API Gateway shall return appropriate error messages (503 Service Unavailable) when a downstream service is unreachable.

**NFR04 â€“ Usability:** The interface shall follow a consistent dark-theme glassmorphism design language. All interactive elements shall provide visual feedback (hover effects, animations). Form validation shall prevent invalid submissions with clear error messages.

**NFR05 â€“ Scalability:** The microservices architecture shall allow independent scaling of each service. The shared MongoDB Atlas database shall support concurrent connections from all services.

**NFR06 â€“ Maintainability:** Each microservice shall have its own package.json, dependencies, and entry point. Changes to one service shall not require modification or redeployment of other services.

**NFR07 â€“ Portability:** The application shall run on any operating system with Node.js 18+ installed. The frontend shall be compatible with modern web browsers (Chrome, Firefox, Edge, Safari).

## 3.5 Use Case Analysis

### 3.5.1 Actors

**Primary Actor â€“ Student:** The main user of the system who registers, logs daily wellness data, views analytics, uses productivity tools, and manages devices.

**Secondary Actor â€“ API Gateway:** Acts as an intermediary, routing requests from the frontend to appropriate microservices.

### 3.5.2 Use Case Descriptions

**Use Case 1: Register Account**
- **Actor:** Student
- **Precondition:** Student does not have an existing account
- **Flow:** Student navigates to registration page â†’ enters name, email, password, device name â†’ system validates input â†’ system hashes password â†’ system creates user record with device info â†’ system generates JWT â†’ system redirects to dashboard
- **Postcondition:** User account created, device registered, JWT issued
- **Alternative Flow:** If email already exists, system displays "User already exists" error

**Use Case 2: Submit Daily Check-in**
- **Actor:** Student (authenticated)
- **Precondition:** Student is logged in with valid JWT
- **Flow:** Student navigates to check-in page â†’ enters study hours, sleep hours, workload, exam proximity, mood, and optional note â†’ clicks "Analyze & Save" â†’ system calculates stress score â†’ system generates recommendations â†’ system stores entry and recommendations â†’ system redirects to dashboard
- **Postcondition:** Stress entry and recommendations stored in database, dashboard updated

**Use Case 3: View Dashboard**
- **Actor:** Student (authenticated)
- **Precondition:** Student is logged in
- **Flow:** Student navigates to dashboard â†’ system fetches last 30 entries â†’ system calculates 7-day averages â†’ system fetches latest recommendations â†’ system renders summary cards, trend charts, and recommendation panel
- **Postcondition:** Dashboard displayed with current wellness analytics

**Use Case 4: Use Focus Mode**
- **Actor:** Student (authenticated)
- **Precondition:** Student is logged in
- **Flow:** Student navigates to Focus Mode â†’ adds session tasks â†’ starts 25-minute timer â†’ completes focus session â†’ system alerts with break notification â†’ 5-minute break timer starts â†’ cycle repeats
- **Postcondition:** Student completes focused study session with managed breaks

**Use Case 5: Manage Devices**
- **Actor:** Student (authenticated)
- **Precondition:** Student has logged in from multiple devices
- **Flow:** Student navigates to Profile â†’ selects Devices tab â†’ views list of all devices â†’ can rename, set primary, logout from, or remove any device
- **Postcondition:** Device list updated according to action taken

---

# CHAPTER 4: SYSTEM DESIGN

## 4.1 High-Level Architecture

The Cognify platform follows a **three-tier architecture** augmented with the **microservices decomposition pattern** and the **API Gateway pattern**:

**Presentation Tier (Frontend):**
The React.js single-page application serves as the presentation layer, handling all user interactions, state management, data visualization, and UI rendering. It communicates exclusively with the API Gateway through RESTful HTTP requests.

**Application Tier (Microservices):**
The business logic is distributed across four independent microservices:
1. **API Gateway (Port 5000):** Entry point for all frontend requests. Routes requests to appropriate services using path-based routing rules.
2. **Auth Service (Port 5001):** Handles user registration, login, password hashing, JWT generation, and device fingerprinting.
3. **Wellness Service (Port 5002):** Manages stress entries, stress score calculation, recommendation generation, dashboard statistics, and journal history.
4. **User Service (Port 5003):** Manages device operations including listing, renaming, removing, setting primary, and remote logout.

**Data Tier (Database):**
MongoDB Atlas serves as the shared persistence layer. All microservices connect to the same MongoDB Atlas cluster and the same `cognify` database. This approach was chosen to maintain data consistency and avoid the complexity of distributed data management while still gaining the benefits of service decomposition.

The architectural flow follows this pattern:
1. The React frontend sends an HTTP request to `http://localhost:5000/api/...`
2. The API Gateway inspects the URL path prefix to determine the target service
3. The gateway proxies the request to the appropriate microservice with all headers intact
4. The microservice processes the request, interacts with MongoDB, and returns a response
5. The gateway passes the response back to the frontend

This architecture provides **location transparency** â€” the frontend has no knowledge of the individual microservice URLs or ports. It only communicates with the gateway, which handles all routing decisions.

## 4.2 Microservices Architecture Design

### 4.2.1 Service Decomposition Strategy

The decomposition of the original monolithic backend into microservices followed the **Domain-Driven Design (DDD)** bounded context principle. Each service encapsulates a cohesive business domain:

| Service | Domain | Responsibility | Models Owned |
|---------|--------|---------------|--------------|
| Auth Service | Identity & Access | User registration, login, JWT issuance, device fingerprinting | User (write) |
| Wellness Service | Wellness Analytics | Stress entries, stress calculation, recommendations, dashboard stats | StressEntry, Recommendation |
| User Service | Device Management | Device CRUD, session management, remote logout | User (read/update devices) |

### 4.2.2 Inter-Service Communication

Cognify uses **synchronous HTTP communication** between the API Gateway and microservices. This was chosen over asynchronous messaging (e.g., message queues) for the following reasons:

1. **Request-Response Pattern:** All interactions in Cognify follow a request-response pattern. The frontend sends a request and waits for a response. Asynchronous messaging would add unnecessary complexity.

2. **Simplicity:** HTTP-based communication is simpler to implement, debug, and monitor compared to message broker systems like RabbitMQ or Apache Kafka.

3. **Low Latency:** Direct HTTP calls have lower latency than message queue-based communication, which is important for interactive user experiences.

4. **Academic Scope:** Using HTTP keeps the project within a manageable scope while still demonstrating microservices principles.

### 4.2.3 Service Port Allocation

| Service | Port | Path Prefix | Description |
|---------|------|-------------|-------------|
| API Gateway | 5000 | All `/api/*` | Routes to downstream services |
| Auth Service | 5001 | `/api/auth` | Authentication endpoints |
| Wellness Service | 5002 | `/api/stress` | Wellness and analytics endpoints |
| User Service | 5003 | `/api/user` | Device management endpoints |
| Frontend (Vite) | 5173 | N/A | React development server |

### 4.2.4 Shared Database Strategy

Unlike purist microservices architectures where each service has its own database, Cognify uses a **shared database** strategy. All services connect to the same MongoDB Atlas cluster and operate on the same `cognify` database.

**Rationale:**
- The User model is needed by both Auth Service (for registration/login) and User Service (for device management). Duplicating the database would create data synchronization challenges.
- MongoDB Atlas free tier provides a single cluster, making database-per-service impractical within the free tier constraints.
- For the scale of this academic project, the shared database provides simplicity without sacrificing the key benefits of service decomposition (independent deployment, fault isolation, independent scaling).

**Safeguard:** Each service defines its own Mongoose model with the identical schema. Since Mongoose models refer to the same MongoDB collection (e.g., `users`, `stressentries`, `recommendations`), all services operate on consistent data.

## 4.3 API Gateway Design Pattern

The API Gateway is the single entry point for all client requests. It implements the **Gateway Routing** pattern, where the gateway examines the incoming request path and routes it to the appropriate downstream service.

### 4.3.1 Routing Rules

The gateway uses the `http-proxy-middleware` library with `pathFilter` to match incoming request paths:

| Incoming Path | Routed To | Target Service |
|---------------|-----------|----------------|
| `/api/auth/*` | `http://localhost:5001/api/auth/*` | Auth Service |
| `/api/stress/*` | `http://localhost:5002/api/stress/*` | Wellness Service |
| `/api/user/*` | `http://localhost:5003/api/user/*` | User Service |
| `/health` | Gateway itself | Health check for all services |

### 4.3.2 Request Proxying Mechanism

The gateway uses `pathFilter` instead of Express mount paths to ensure the **full original URL** is forwarded to the downstream service. This is critical â€” if the gateway stripped the path prefix (e.g., forwarding `/login` instead of `/api/auth/login`), the downstream service's Express routes would not match.

### 4.3.3 Health Monitoring

The gateway provides a `/health` endpoint that checks the availability of all downstream services. It sends an HTTP GET request to each service's `/health` endpoint with a 3-second timeout. The aggregated status is returned to the caller, enabling quick diagnosis of service availability.

### 4.3.4 Error Handling

Each proxy route includes an error handler that catches connection failures and returns a **503 Service Unavailable** response with a descriptive message (e.g., "Auth Service is unavailable"). This prevents the frontend from receiving raw proxy errors and provides meaningful error information.

### 4.3.5 CORS Handling

The gateway handles Cross-Origin Resource Sharing (CORS) at the gateway level using the `cors` middleware. This means individual microservices also have their own CORS middleware as defense-in-depth, but the gateway's CORS handling ensures the frontend can communicate without issues regardless of individual service configuration.

## 4.4 Database Design

### 4.4.1 Database Selection Rationale

MongoDB was chosen over relational databases (MySQL, PostgreSQL) for the following reasons:

1. **Schema Flexibility:** Wellness entries contain nested objects (detected contexts, recommendations with variable-length suggestion arrays). MongoDB's document model handles this naturally without joins.

2. **Embedded Documents:** The User model contains an embedded array of Device sub-documents. In MongoDB, this is a native pattern. In SQL, it would require a separate `devices` table with foreign keys and JOIN operations.

3. **JSON Compatibility:** MongoDB stores data in BSON (Binary JSON), which maps directly to JavaScript objects. This eliminates impedance mismatch between the application and database layers.

4. **Cloud Availability:** MongoDB Atlas provides a free tier with automatic backups, monitoring, and global availability â€” ideal for academic projects.

### 4.4.2 Collection Design

The database contains three collections:

**Users Collection (`users`):**
This collection stores user account information and embedded device records. Each user document contains the user's name, email, hashed password, role (student/faculty/admin), an array of embedded device sub-documents, and a reference to the primary device.

Each device sub-document contains: a unique device ID (generated using crypto.randomBytes), device name, device type (mobile/tablet/desktop/laptop), browser name, operating system, IP address, last login timestamp, active status, and creation timestamp.

**Stress Entries Collection (`stressentries`):**
This collection stores individual wellness check-in records. Each document contains a reference to the user (ObjectId), submission date, study hours, sleep hours, workload intensity, exam proximity in days, mood rating, optional personal note, computed stress score, classified stress level, and detected stress context string.

**Recommendations Collection (`recommendations`):**
This collection stores the recommendation sets generated for each stress entry. Each document contains a reference to the user and the associated stress entry, generation date, and an array of suggestion sub-documents. Each suggestion contains a title, description, analytical reason, and category.

### 4.4.3 Indexing Strategy

MongoDB automatically creates an index on the `_id` field of each collection. Additionally, the following indexes support query performance:

- `users.email`: Unique index for fast login lookups and duplicate detection
- `users.devices.deviceId`: Sparse unique index for device identification
- `stressentries.user`: Index for filtering entries by user ID (used in dashboard and history queries)
- `recommendations.user`: Index for filtering recommendations by user

### 4.4.4 Data Relationships

The database uses a hybrid approach combining embedded documents and references:

- **Embedded:** Device sub-documents within User (one-to-many within same entity)
- **Referenced:** StressEntry references User via ObjectId (one-to-many across entities)
- **Referenced:** Recommendation references both User and StressEntry via ObjectId

## 4.5 API Design

The Cognify API follows RESTful design principles with consistent URL patterns, appropriate HTTP methods, and standardized response formats.

### 4.5.1 API Endpoint Specification

**Auth Service Endpoints:**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login existing user | No |

**Wellness Service Endpoints:**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/stress/entry` | Submit wellness check-in | Yes |
| GET | `/api/stress/history` | Get all past entries | Yes |
| GET | `/api/stress/stats` | Get dashboard statistics | Yes |
| GET | `/api/stress/recommendations/latest` | Get latest recommendations | Yes |

**User Service Endpoints:**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/user/devices` | List all devices | Yes |
| POST | `/api/user/devices/remove` | Remove a device | Yes |
| POST | `/api/user/devices/rename` | Rename a device | Yes |
| POST | `/api/user/devices/primary` | Set primary device | Yes |
| POST | `/api/user/devices/logout-device` | Logout from device | Yes |
| POST | `/api/user/devices/logout-others` | Logout from all others | Yes |

## 4.6 Stress Analysis Algorithm Design

The Stress Analysis Algorithm is the intellectual core of the Cognify platform. It processes five input variables and produces a normalized Stress Score along with contextual labels.

### 4.6.1 Input Variables

| Variable | Type | Range | Description |
|----------|------|-------|-------------|
| sleepHours | Decimal | 0â€“24 | Hours of sleep the previous night |
| studyHours | Decimal | 0â€“24 | Hours of study during the day |
| workload | Categorical | low/medium/high | Self-reported assignment workload |
| examProximity | Integer | 0â€“365 | Days until the next major exam |
| mood | Integer | 1â€“5 | Self-reported mood (1=stressed, 5=great) |

### 4.6.2 Scoring Mechanism

The algorithm uses a **weighted additive scoring model** where each factor contributes points to the total stress score. The maximum theoretical score is capped at 100.

**Factor 1 â€“ Sleep Analysis (Max 30 points):**
Sleep deprivation is one of the strongest predictors of student stress. Less than 5 hours of sleep triggers "Severe Sleep Deprivation" context with 30 points. Between 5 and 7 hours triggers "Mild Sleep Deficit" with 15 points. Seven or more hours contributes 0 points.

**Factor 2 â€“ Study Load (Max 20 points):**
Excessive study hours have diminishing returns and indicate unsustainable work patterns. Over 12 hours triggers "Extreme Study Load" with 20 points. Between 8 and 12 hours triggers "High Study Load" with 10 points.

**Factor 3 â€“ Workload Intensity (Max 20 points):**
High assignment workload contributes 20 points with "High Assignment Workload" context. Medium workload contributes 10 points. Low workload contributes 0 points.

**Factor 4 â€“ Exam Proximity (Max 30 points):**
Examination pressure is the highest-weighted factor. Three or fewer days until exam triggers "Immediate Exam Pressure" with 30 points. Between 4 and 7 days triggers "Upcoming Exams" with 15 points. More than 7 days contributes 0 points.

**Factor 5 â€“ Mood Adjustment (Â±10 points):**
Self-reported mood acts as a correction factor. Mood 1 adds 10 points, mood 2 adds 5 points, mood 4 subtracts 5 points, and mood 5 subtracts 10 points. This allows the student's subjective experience to modify the algorithmically computed score.

### 4.6.3 Score Normalization and Classification

The raw score is clamped to the range [0, 100] using min/max normalization. The final score is then classified:

| Score Range | Level | Interpretation |
|-------------|-------|----------------|
| 0â€“30 | Low | Student is managing well; maintain current routine |
| 31â€“60 | Moderate | Some stress indicators present; preventive action recommended |
| 61â€“100 | High | Multiple stress factors detected; immediate intervention needed |

### 4.6.4 Context Detection

The algorithm also generates a comma-separated context string that identifies specific stress triggers. This context is stored with the entry and displayed in the journal history to help students understand what factors contributed to their stress level on a given day.

## 4.7 Recommendation Engine Design

The Recommendation Engine analyzes the wellness entry data and the computed stress profile to generate a prioritized list of actionable suggestions.

### 4.7.1 Recommendation Categories

| Category | Description | Triggered By |
|----------|-------------|-------------|
| Relaxation | Immediate stress relief techniques | High stress level |
| Sleep | Sleep hygiene and recovery advice | Sleep deprivation |
| Study | Study efficiency and technique tips | Exam proximity, high study hours |
| Wellness | General mental health guidance | Low mood, moderate stress |
| General | Positive reinforcement | Low stress level |

### 4.7.2 Decision Logic

The engine follows a priority-based evaluation:

1. **Global Check:** If stress level is "High", generate an immediate decompression recommendation (highest priority).
2. **Sleep Check:** If sleep < 5 hours, generate emergency sleep reset. If sleep < 7 hours, generate sleep hygiene advice.
3. **Exam Check:** If exam within 3 days, generate focused study technique recommendation.
4. **Study Load Check:** If study hours > 9, generate efficiency-over-volume advice.
5. **Mood Check:** If mood â‰¤ 2, generate mental reset recommendation.
6. **Moderate Stress Check:** If stress is "Moderate" and no imminent exams, generate balanced routine advice.
7. **Default (Low Stress):** If no other recommendations triggered, generate positive reinforcement.

This creates a personalized, context-aware set of recommendations that directly address the specific wellness issues identified in the student's entry.

## 4.8 Frontend Component Architecture

The React frontend follows a **page-based component architecture** with shared components and centralized state management.

### 4.8.1 Component Hierarchy

The application is organized into three layers:

**App Layer (Root):**
The App component manages global authentication state (user object) and routing. It wraps all routes inside a BrowserRouter and applies protected route guards for authenticated pages.

**Page Components (10 pages):**
Each page represents a distinct feature area: Landing (public homepage), Login, Register, Dashboard (analytics overview), AddEntry (daily check-in form), Recommendations (personalized guidance), Profile (user stats and device management), History (journal timeline), Resources (wellness directory), and FocusMode (Pomodoro timer).

**Shared Components (3 components):**
Navbar (persistent navigation bar with logout and breathing exercise access), BreathingModal (animated 4-4-4 box breathing guide), and DeviceManagement (device list with CRUD operations).

### 4.8.2 State Management Strategy

Cognify uses a lightweight state management approach without external state management libraries (Redux, Zustand):

- **Global State:** User authentication state is lifted to the App component and passed down via props
- **Persistent State:** JWT token and user data are stored in localStorage for session persistence across page refreshes
- **Local State:** Each page component manages its own UI state (loading, form data, API responses) using React's useState hook
- **Side Effects:** API calls and data fetching are handled using React's useEffect hook

### 4.8.3 Design System

The frontend implements a cohesive design system using CSS custom properties (variables):

- **Color Palette:** Dark theme with indigo primary (#6366f1), pink secondary (#ec4899), cyan accent (#22d3ee), and semantic colors for success, warning, and danger states
- **Typography:** Outfit font family from Google Fonts with weights 300, 400, 600, and 700
- **Component Patterns:** Glass panels with backdrop blur, gradient buttons with hover elevation, gradient text headings, consistent spacing and border-radius values

## 4.9 Security Architecture

### 4.9.1 Authentication Flow

1. User submits credentials (email + password) to the Auth Service
2. Auth Service verifies the password against the bcrypt hash stored in MongoDB
3. Upon successful verification, Auth Service generates a JWT containing: user ID, role, device ID, with a 7-day expiration
4. JWT is returned to the frontend and stored in localStorage
5. For subsequent requests, the frontend includes the JWT in the Authorization header as a Bearer token
6. Each microservice independently verifies the JWT using the shared JWT_SECRET
7. If verification succeeds, the decoded user data is attached to the request object for downstream use

### 4.9.2 Cross-Service Authentication

All microservices share the same `JWT_SECRET` environment variable. This means a token issued by the Auth Service is valid across the Wellness Service and User Service without the need for inter-service authentication calls. This approach, known as **symmetric JWT verification**, provides efficient distributed authentication at the cost of requiring consistent secret management across services.

### 4.9.3 Password Security

Passwords are hashed using bcrypt with 12 salt rounds. This means each password undergoes 2^12 (4,096) iterations of the Blowfish cipher, making brute-force attacks computationally expensive. Plain-text passwords are never stored or logged.

---

# CHAPTER 5: IMPLEMENTATION

## 5.1 Development Environment Setup

The Cognify platform was developed using the following development environment:

**Operating System:** Windows 10/11
**Code Editor:** Visual Studio Code with extensions for JavaScript, React, and Node.js development
**Runtime:** Node.js v18+ (LTS) with npm package manager
**Database:** MongoDB Atlas (M0 Free Tier, cloud-hosted cluster)
**Version Control:** Git with GitHub for repository hosting
**Browser:** Google Chrome with React Developer Tools extension

**Project Initialization Process:**

The project was structured as a monorepo containing separate directories for the frontend and backend services. The frontend was bootstrapped using Vite (a next-generation build tool offering near-instant hot module replacement), and each backend microservice was initialized as an independent Node.js project with its own package.json and dependency tree.

Each microservice maintains its own `.env` file containing environment-specific configuration (port number, MongoDB URI, JWT secret), enabling independent configuration without cross-service dependencies.

## 5.2 API Gateway Implementation

The API Gateway serves as the single entry point for all frontend requests. It is implemented as a lightweight Express.js application that uses the `http-proxy-middleware` library to forward requests to downstream microservices.

**Key Design Decisions:**

1. **Path-Based Routing:** The gateway uses `pathFilter` configuration to match incoming request URL paths against service-specific prefixes (`/api/auth`, `/api/stress`, `/api/user`). This approach ensures the full original URL is forwarded to the target service, maintaining route compatibility.

2. **No Body Parsing:** The gateway deliberately does NOT use `express.json()` middleware. If the gateway parsed the request body, it would consume the input stream, preventing the proxy middleware from forwarding the body to the downstream service. This is a critical subtlety in gateway implementation that was discovered during development.

3. **Transparent Proxying:** The gateway preserves all request headers (including the Authorization header with the JWT token) when proxying requests. This ensures authenticated requests reach downstream services with their credentials intact.

4. **Error Resilience:** Each proxy route includes an error handler that catches connection failures and returns a structured 503 response. This prevents raw ECONNREFUSED errors from reaching the frontend.

5. **Health Aggregation:** The `/health` endpoint performs parallel health checks against all downstream services using Node.js's built-in `http` module with 3-second timeouts, providing an instant overview of system health.

**Request Lifecycle Through the Gateway:**

Step 1: Frontend sends `POST http://localhost:5000/api/stress/entry` with JWT in Authorization header
Step 2: Gateway receives request and matches `/api/stress` path filter
Step 3: Gateway proxies the complete request (headers, body, URL) to `http://localhost:5002/api/stress/entry`
Step 4: Wellness Service processes the request, calculates stress, generates recommendations
Step 5: Wellness Service returns JSON response
Step 6: Gateway passes the response back to the frontend unchanged

## 5.3 Auth Service Implementation

The Auth Service handles all identity and access management operations. It runs independently on port 5001 and manages the User collection in MongoDB.

**Registration Flow:**

When a new user submits the registration form, the Auth Service performs the following operations in sequence:

1. Extracts user data (name, email, password, role, device name) from the request body
2. Checks for existing users with the same email address to prevent duplicates
3. Hashes the password using bcrypt with 12 salt rounds (producing a 60-character hash string)
4. Parses the User-Agent header to extract browser name, operating system, and device type using the ua-parser-js library
5. Generates a unique device ID using Node.js's crypto.randomBytes (16 bytes, hex-encoded to produce a 32-character string)
6. Creates a new User document in MongoDB with the hashed password and embedded device information
7. Signs a JWT containing the user ID, role, and device ID with a 7-day expiration
8. Returns the user object, JWT token, and device ID to the frontend

**Login Flow:**

The login process follows a similar pattern but includes device deduplication logic:

1. Finds the user by email address in the database
2. Compares the submitted plaintext password against the stored bcrypt hash using bcrypt.compare
3. Parses device information from the request headers
4. Checks if a device with the same IP address AND browser already exists in the user's device array
5. If the device exists, updates the lastLogin timestamp and sets isActive to true
6. If the device is new, appends a new device subdocument to the user's devices array
7. Saves the updated user document and returns the JWT

**Device Fingerprinting:**

The system creates a "fingerprint" for each device by combining browser name, operating system, device type, and IP address. This fingerprint is used during login to determine whether the user is logging in from a known device or a new one. If the same IP address and browser combination is detected, the system recognizes it as a returning device and updates the existing record rather than creating a duplicate.

## 5.4 Wellness Service Implementation

The Wellness Service is the most feature-rich microservice, handling stress analysis, recommendation generation, dashboard statistics, and journal history. It runs on port 5002.

**Daily Check-in Processing:**

When a student submits a daily check-in, the Wellness Service orchestrates a complex processing pipeline:

1. **Input Reception:** The service receives six parameters from the request body: studyHours, sleepHours, workload, examProximity, mood, and note.

2. **Stress Calculation:** The input data is passed to the stress analysis engine (stressEngine.js), which applies the weighted multi-factor algorithm to compute the stress score, determine the stress level, and detect specific stress contexts.

3. **Entry Persistence:** A new StressEntry document is created in MongoDB containing both the raw input data (study hours, sleep hours, etc.) and the computed results (stress score, level, context).

4. **Recommendation Generation:** The input data and stress results are passed to the recommendation engine, which evaluates multiple conditions to generate a prioritized list of contextual suggestions.

5. **Recommendation Persistence:** A new Recommendation document is created in MongoDB, linked to the user and the stress entry via ObjectId references.

6. **Response:** Both the stress entry and recommendations are returned to the frontend in a single response, enabling immediate display of results.

**Dashboard Statistics Endpoint:**

The dashboard statistics endpoint (`GET /api/stress/stats`) performs the following operations:

1. Fetches the last 30 stress entries for the authenticated user, sorted chronologically (oldest first) for chart display
2. Extracts the most recent 7 entries from the result set
3. Calculates rolling averages for stress score, sleep hours, and study hours across these 7 entries
4. Identifies the latest entry for current stress level and exam proximity display
5. Returns a structured response with chartData (array of 30 entries) and summary (calculated averages and latest values)

This approach minimizes database queries (a single query retrieves all needed data) while providing comprehensive analytics for the dashboard.

**Journal History Endpoint:**

The history endpoint (`GET /api/stress/history`) retrieves all stress entries for the user, sorted by date in descending order (most recent first). The frontend then renders each entry as a card with date/time, mood icon, sleep/study/stress statistics, and personal notes.

**Latest Recommendation Endpoint:**

The recommendation endpoint (`GET /api/stress/recommendations/latest`) fetches the most recent recommendation document for the user using `findOne` with descending date sort. This is used by both the Dashboard (to show latest insights) and the Recommendations page (to display the full action plan).

## 5.5 User Service Implementation

The User Service manages device-related operations. It runs on port 5003 and operates on the same User collection as the Auth Service.

**Device Listing:**

When the user navigates to the Devices tab in their profile, the frontend calls `GET /api/user/devices`. The service finds the user by the ID from the JWT token and returns the devices array from the user document.

**Device Removal:**

Device removal filters the user's devices array to exclude the specified deviceId, then saves the updated document. The operation is idempotent â€” removing a non-existent device simply leaves the array unchanged.

**Device Renaming:**

Renaming locates the specific device sub-document within the array using the find method, updates its deviceName field, and saves the parent user document.

**Primary Device Designation:**

Setting a primary device updates the `primaryDevice` field on the user document to the specified deviceId. The frontend uses this to display a "Primary" badge next to the designated device.

**Remote Logout:**

The logout operations set the `isActive` flag to `false` on targeted devices. Single-device logout affects one specific device, while "logout from all others" iterates through the devices array and deactivates all devices except the one matching the current device ID.

## 5.6 Frontend Implementation

The React frontend was built using a component-based architecture with Vite as the build tool. The implementation covers 10 page components and 3 shared components.

### 5.6.1 Routing and Navigation

The application uses React Router v7 for client-side routing. Routes are defined declaratively in the App component. Protected routes are implemented using a custom `ProtectedRoute` wrapper component that checks for the presence of a user object in state before rendering the child component. If no user is found, it redirects to the login page using React Router's Navigate component.

### 5.6.2 Authentication State Management

Authentication state follows this lifecycle:

1. **On App Load:** The App component's useEffect hook checks localStorage for existing token and user data. If found and valid JSON, the user state is populated, enabling immediate access to protected routes without re-login.

2. **On Login/Register:** The response from the Auth Service is stored in localStorage (token, user JSON, device ID) and user state is updated, triggering a re-render that shows the authenticated UI.

3. **On Logout:** The Navbar's logout function clears localStorage, sets user state to null, and navigates to the login page.

### 5.6.3 Landing Page

The Landing page serves as the public homepage for unauthenticated users. It features a hero section with the Cognify brain icon (animated with scale transition), a gradient headline ("Master Your Mind. Unleash Potential."), a descriptive subtitle, and call-to-action buttons for registration and login.

Below the hero section, three feature preview cards highlight Smart Tracking, Privacy First, and Focus Mode capabilities. Each card uses Framer Motion's `whileInView` animation to create a staggered reveal effect as the user scrolls.

### 5.6.4 Dashboard Page

The Dashboard is the primary landing page for authenticated users and the most complex frontend component. It displays:

1. **Quote Banner:** A randomly selected motivational quote from a predefined array, displayed with a quote icon and italic styling.

2. **Summary Cards (4):** Grid of cards showing Current Stress (with color-coded level), 7-Day Average Sleep, Exam Readiness (days until next exam), and Study Consistency. Each card features a large background watermark icon, animated entry with staggered delays, and a colored accent icon.

3. **Stress vs Sleep Trend Chart:** An area chart built with Recharts showing stress scores and sleep hours over the last 30 entries. The chart features gradient fills, custom tooltips with dark theme styling, and a responsive container.

4. **Latest Insights Panel:** Displays up to 3 recommendations from the latest recommendation set, with categorized icons (AlertCircle for emergency, CheckCircle for normal) and staggered entry animations.

### 5.6.5 Daily Check-in Page

The AddEntry page provides a structured form for submitting wellness data. It includes numeric inputs for study hours and sleep hours (with 0.5 step increments), a dropdown for workload intensity, a numeric input for exam proximity, a mood selector (5 clickable buttons with active state highlighting), and a text area for personal notes.

On submission, the form data is parsed (string to number conversions for decimal and integer fields) and sent to the Wellness Service. A successful submission redirects the user to the dashboard.

### 5.6.6 Journal History Page with PDF Export

The History page renders all past entries as timeline cards with rich information display. Each card shows the entry date and time, mood icon (Smile/Meh/Frown based on mood level), sleep and study statistics, stress score with level-based color coding, detected context, and personal notes.

The PDF export feature uses jsPDF and jsPDF-autotable to generate a downloadable PDF document. The generated report includes a styled header with the title "Wellness Report", generation date, and a formatted table containing all entries with Date, Mood, Sleep, Study, Stress, and Note columns. The table uses a purple header and alternating row colors.

### 5.6.7 Profile Page

The Profile page features a tab-based layout switching between Profile and Devices views. The Profile tab displays a generated avatar (user's first initial on a gradient circle), user name and email, wellness statistics (average sleep, average stress, total entries), and earned achievement badges.

**Achievement Badge System:**
The system evaluates the user's statistics and awards badges:
- "Zen Master" â€” awarded when current stress level is Low
- "Sleep Guardian" â€” awarded when average sleep â‰¥ 7 hours
- "Journey Started" â€” awarded when at least one entry exists
- "Consistency King" â€” awarded when 3 or more entries are logged

## 5.7 Stress Analysis Algorithm â€” Detailed Walkthrough

To illustrate the algorithm's operation, consider a sample entry:

**Input:** studyHours=10, sleepHours=5.5, workload="high", examProximity=3, mood=2

**Calculation:**
- Sleep: 5.5 hours (between 5 and 7) â†’ +15 points + "Mild Sleep Deficit"
- Study: 10 hours (between 8 and 12) â†’ +10 points + "High Study Load"
- Workload: "high" â†’ +20 points + "High Assignment Workload"
- Exam: 3 days (â‰¤3) â†’ +30 points + "Immediate Exam Pressure"
- Mood: 2 â†’ +5 points (adjustment)

**Raw Score:** 15 + 10 + 20 + 30 + 5 = 80
**Clamped Score:** max(0, min(100, 80)) = 80
**Level:** 80 > 60 â†’ "High"
**Context:** "Mild Sleep Deficit, High Study Load, High Assignment Workload, Immediate Exam Pressure"

This student would receive High-priority recommendations including immediate decompression, sleep hygiene advice, spaced repetition techniques, and efficiency guidance.

## 5.8 Recommendation Engine â€” Detailed Walkthrough

Using the same example (Score: 80, Level: High):

1. **High Stress Check** (TRIGGERED): "Immediate Decompression" â€” Stop studying for 30 minutes, practice 4-7-8 breathing
2. **Sleep Check** (TRIGGERED, 5.5 < 7): "Sleep Hygiene Check" â€” Avoid screens 1 hour before bed
3. **Exam Check** (TRIGGERED, 3 â‰¤ 3): "Spaced Repetition & Focus" â€” Use active recall, 25m work / 5m break
4. **Study Load Check** (TRIGGERED, 10 > 9): "Efficiency Over Volume" â€” Two focused hours beats five distracted hours
5. **Mood Check** (TRIGGERED, 2 â‰¤ 2): "Mental Reset" â€” Step outside for 10 minutes

Total: 5 recommendations generated, each targeting a specific issue identified in the student's data.

## 5.9 Data Visualization

The Dashboard employs Recharts (a React-based charting library built on D3.js) for data visualization. The primary chart is an Area Chart showing two overlapping data series:

- **Stress Score** (pink/magenta): Displayed as a filled area with a gradient from 30% opacity at the top to 0% at the bottom, creating a subtle heat-map effect.
- **Sleep Hours** (indigo/purple): Similarly styled with indigo gradient fill.

The chart features:
- Custom grid lines with low opacity to avoid visual clutter
- Formatted X-axis showing abbreviated date labels (e.g., "Mar 15")
- Responsive container that automatically resizes based on parent dimensions
- Dark-themed tooltip with rounded corners and blur shadow
- Legend for series identification

The visual correlation between stress and sleep trends allows students to visually identify patterns â€” for example, that stress rises on days following poor sleep.

## 5.10 Focus Mode and Productivity Tools

### 5.10.1 Pomodoro Timer

The Focus Mode page implements a Pomodoro technique timer with the following state machine:

**States:** Focus (25 minutes) â†” Break (5 minutes)
**Transitions:** Timer reaches 0 â†’ Alert â†’ Switch to opposite state
**Controls:** Start/Pause (toggle), Reset (return to current mode's starting time)

The timer uses React's useEffect hook with a setInterval that decrements the timeLeft state every second. When timeLeft reaches 0, the timer pauses, displays an alert notification, and automatically transitions to the opposite mode.

The time display uses monospace font formatting with zero-padded minutes and seconds (e.g., "24:59") for clear readability.

### 5.10.2 Session Task Management

Users can add tasks for their current focus session using a text input. Tasks are stored in component state as an array of objects with id (timestamp-based), text, and completed (boolean) fields.

Tasks can be toggled between completed and incomplete states (visually shown with strikethrough text and color dimming), or removed entirely. This provides a lightweight task management system without requiring database persistence.

### 5.10.3 Breathing Exercise Modal

The breathing exercise is implemented as a full-screen modal overlay with a circular animated guide. The animation uses Framer Motion's `animate` property to:

- **Inhale Phase (4 seconds):** Circle scales up to 1.5x with full opacity
- **Hold Phase (4 seconds):** Circle maintains 1.5x scale with reduced opacity (0.8)
- **Exhale Phase (4 seconds):** Circle scales back to 1.0x with full opacity

The phases cycle automatically using nested setTimeout calls. The visual design uses a radial gradient from indigo to transparent, creating a pulsing glow effect against the dark backdrop.

---

# CHAPTER 6: TESTING

## 6.1 Testing Strategy

The Cognify platform was tested using a multi-layered testing approach covering individual components, service integrations, API contracts, and end-to-end user workflows.

**Testing Levels:**
1. **Unit Testing:** Individual functions (stress calculation, recommendation generation) tested in isolation
2. **Integration Testing:** Service-to-database and gateway-to-service communication tested
3. **API Testing:** All API endpoints tested with valid and invalid inputs
4. **End-to-End Testing:** Complete user workflows tested through the browser

## 6.2 Unit Testing

### 6.2.1 Stress Calculation Engine Tests

The stress calculation function was tested with boundary values for each input parameter:

**Test Case U1: Minimum Stress Scenario**
Input: sleepHours=9, studyHours=4, workload="low", examProximity=30, mood=5
Expected: score=0, level="Low"
Result: PASS â€” Score correctly calculated as 0 with maximum mood bonus capped at 0

**Test Case U2: Maximum Stress Scenario**
Input: sleepHours=3, studyHours=14, workload="high", examProximity=1, mood=1
Expected: score=100 (capped), level="High"
Result: PASS â€” Raw score 110 correctly capped at 100

**Test Case U3: Moderate Stress with Mixed Factors**
Input: sleepHours=6, studyHours=7, workload="medium", examProximity=5, mood=3
Expected: score=40, level="Moderate"
Result: PASS â€” 15 (sleep) + 0 (study) + 10 (workload) + 15 (exam) + 0 (mood) = 40

**Test Case U4: Mood Correction Factor**
Input: sleepHours=6, studyHours=10, workload="high", examProximity=10, mood=5
Expected: score=35, level="Moderate"
Result: PASS â€” 15 + 10 + 20 + 0 - 10 (mood 5) = 35

### 6.2.2 Recommendation Engine Tests

**Test Case U5: High Stress with Sleep Deprivation**
Input: High stress level + sleepHours=4
Expected: Recommendations include "Immediate Decompression" AND "Emergency Sleep Reset"
Result: PASS â€” Both recommendations generated with correct categories

**Test Case U6: Low Stress Default Recommendation**
Input: Low stress level, all parameters normal
Expected: Single recommendation "Maintain Momentum"
Result: PASS â€” Default positive reinforcement generated when no other triggers activated

## 6.3 Integration Testing

### 6.3.1 Gateway-to-Service Communication

**Test Case I1: Auth Service Routing**
Action: POST request to gateway `/api/auth/login`
Expected: Request forwarded to Auth Service on port 5001
Result: PASS â€” Auth Service correctly received and processed the request

**Test Case I2: Wellness Service Routing**
Action: GET request to gateway `/api/stress/stats` with Authorization header
Expected: Request forwarded to Wellness Service on port 5002 with headers intact
Result: PASS â€” JWT token correctly propagated through gateway to Wellness Service

**Test Case I3: Service Down Handling**
Action: Stop Wellness Service, send request through gateway
Expected: Gateway returns 503 with "Wellness Service is unavailable"
Result: PASS â€” Error handler correctly returned structured error response

### 6.3.2 Service-to-Database Communication

**Test Case I4: MongoDB Connection Pool**
Action: Start all three microservices simultaneously
Expected: All services establish independent MongoDB connections
Result: PASS â€” Each service connected to MongoDB Atlas with independent connection pools

## 6.4 API Testing

### 6.4.1 Authentication API Tests

**Test Case A1: Successful Registration**
Endpoint: POST `/api/auth/register`
Input: Valid name, unique email, password, device name
Expected: 201 status, JWT token, user object, device ID
Result: PASS

**Test Case A2: Duplicate Email Registration**
Endpoint: POST `/api/auth/register`
Input: Email that already exists in database
Expected: 400 status, message "User already exists"
Result: PASS

**Test Case A3: Successful Login**
Endpoint: POST `/api/auth/login`
Input: Valid email and correct password
Expected: 200 status, JWT token, user object with device array
Result: PASS

**Test Case A4: Login with Wrong Password**
Endpoint: POST `/api/auth/login`
Input: Valid email, incorrect password
Expected: 400 status, message "Invalid credentials"
Result: PASS

**Test Case A5: Login with Non-existent Email**
Endpoint: POST `/api/auth/login`
Input: Email not in database
Expected: 404 status, message "User not found"
Result: PASS

### 6.4.2 Wellness API Tests

**Test Case A6: Submit Valid Entry**
Endpoint: POST `/api/stress/entry`
Input: Valid wellness data with JWT token
Expected: 201 status, entry with calculated stress score, recommendations array
Result: PASS â€” Score of 70 calculated for high-stress input

**Test Case A7: Submit Entry Without Authentication**
Endpoint: POST `/api/stress/entry`
Input: Valid wellness data without Authorization header
Expected: 401 status, message "Auth failed: No token"
Result: PASS

**Test Case A8: Fetch Dashboard Statistics**
Endpoint: GET `/api/stress/stats`
Expected: 200 status, chartData array, summary object with averages
Result: PASS â€” Rolling averages correctly calculated from last 7 entries

### 6.4.3 Device Management API Tests

**Test Case A9: List Devices**
Endpoint: GET `/api/user/devices`
Expected: 200 status, devices array with device details
Result: PASS

**Test Case A10: Remove Device**
Endpoint: POST `/api/user/devices/remove`
Input: Valid device ID
Expected: 200 status, updated devices array without removed device
Result: PASS

## 6.5 End-to-End Testing

**Test Case E1: Complete User Journey**
Steps: Register â†’ Login â†’ Submit Check-in â†’ View Dashboard â†’ View History â†’ Export PDF â†’ Use Focus Timer â†’ Try Breathing Exercise â†’ Manage Devices â†’ Logout
Result: PASS â€” All features functioned as expected through the browser interface

**Test Case E2: Multi-Device Simulation**
Steps: Login from Chrome â†’ Login from Edge â†’ View devices in Chrome â†’ Logout from Edge via remote logout in Chrome â†’ Verify Edge device shows inactive
Result: PASS â€” Device management correctly tracked and managed sessions across browsers

## 6.6 Test Results Summary

| Test Category | Total Tests | Passed | Failed | Pass Rate |
|--------------|-------------|--------|--------|-----------|
| Unit Tests | 6 | 6 | 0 | 100% |
| Integration Tests | 4 | 4 | 0 | 100% |
| API Tests | 10 | 10 | 0 | 100% |
| End-to-End Tests | 2 | 2 | 0 | 100% |
| **Total** | **22** | **22** | **0** | **100%** |

All 22 test cases passed successfully, confirming the reliability and correctness of the Cognify platform across all architectural layers.

---

# CHAPTER 7: RESULTS AND DISCUSSION

## 7.1 Screenshots and Application Walkthrough

The completed Cognify platform was tested and validated through a comprehensive walkthrough of all features. The following describes the visual appearance and functionality of each major screen in the application:

### 7.1.1 Landing Page

The landing page presents a premium dark-themed interface with a centered hero section. At the top, a Brain icon with a gradient glow effect immediately establishes the platform's identity. The headline "Master Your Mind. Unleash Potential." uses a gradient text effect transitioning from indigo to cyan. Below, a descriptive subtitle explains the platform's purpose. Two call-to-action buttons ("Get Started" and "Login") invite user interaction.

Three feature preview cards below the fold showcase Smart Tracking, Privacy First, and Focus Mode capabilities. Each card animates into view as the user scrolls, creating an engaging first impression.

### 7.1.2 Dashboard

The Dashboard is the most information-dense screen, presenting a comprehensive wellness overview. It greets the user by name with a randomly selected motivational quote. Four summary cards display key metrics: Current Stress level (color-coded red for High, yellow for Moderate, green for Low), 7-Day Average Sleep with status indicator, Exam Readiness countdown, and Study Consistency average.

Below the cards, a two-column layout shows a Stress vs Sleep trend area chart on the left and a Latest Insights panel on the right. The chart uses gradient fills and custom tooltips. The insights panel shows the top 3 recommendations from the latest analysis.

### 7.1.3 Daily Check-in

The check-in page presents a clean, focused form within a glass panel. Input fields for study hours and sleep hours use 0.5-step numeric inputs. The workload dropdown offers Low, Medium, and High options. Exam proximity accepts a whole number. The mood selector features 5 clickable buttons with highlighted active state. An optional notes text area allows personal reflection.

### 7.1.4 Recommendations Page

The Recommendations page displays the full action plan generated from the latest check-in. Each recommendation appears as a bordered card with a colored left border (indigo for primary, lighter for subsequent). The title, description, and analytical reason are clearly separated. Below the action plan, a suggested daily schedule is displayed as a timeline with work/break labels.

### 7.1.5 Journal History

The History page shows all past entries as horizontal cards in reverse chronological order. Each card is divided into three sections: date/time with mood icon (left), key statistics with colored icons (center), and personal notes with detected context (right). An export button generates a PDF report with formatted tables.

### 7.1.6 Focus Mode

The Focus Mode page displays a large countdown timer (25:00 or 05:00) with monospace font. A status badge indicates the current mode ("Deep Focus Mode" or "Break Time") with appropriate color coding. Start/Pause and Reset buttons provide control. Below, a Session Goals section allows adding, completing, and removing tasks.

### 7.1.7 Profile and Device Management

The Profile page features a tab-based layout. The Profile tab shows a generated avatar (first initial on a gradient circle), user name, email, wellness statistics, and achievement badges. The Devices tab lists all registered devices with metadata, offering actions to set primary, rename, remote logout, and remove.

## 7.2 Performance Analysis

Performance was measured on a standard development machine (Intel i5, 8GB RAM, Windows 11) with the following results:

| Metric | Measured Value | Target | Status |
|--------|---------------|--------|--------|
| API Gateway Routing Latency | ~15ms | < 50ms | âœ… Met |
| Auth Service â€“ Registration | ~180ms | < 500ms | âœ… Met |
| Auth Service â€“ Login | ~120ms | < 500ms | âœ… Met |
| Wellness Service â€“ Entry + Recommendations | ~85ms | < 200ms | âœ… Met |
| Wellness Service â€“ Dashboard Stats | ~45ms | < 200ms | âœ… Met |
| Frontend Initial Load (Vite Dev) | ~723ms | < 2000ms | âœ… Met |
| Stress Calculation Algorithm | ~1ms | < 10ms | âœ… Met |
| PDF Report Generation (15 entries) | ~150ms | < 1000ms | âœ… Met |
| MongoDB Atlas Connection Time | ~250ms | < 500ms | âœ… Met |

All performance targets were met or exceeded. The microservices architecture does add a small latency overhead (~15ms) for API Gateway routing compared to direct service calls, but this is well within acceptable limits for a web application.

## 7.3 Comparison with Objectives

| Objective | Status | Evidence |
|-----------|--------|----------|
| Microservices Architecture with 4 services | âœ… Achieved | API Gateway, Auth, Wellness, User services operating independently |
| Multi-factor Stress Analysis Algorithm | âœ… Achieved | 5-factor weighted algorithm with 0â€“100 scoring and 3-level classification |
| Recommendation Engine | âœ… Achieved | Context-aware engine generating categorized suggestions based on stress profile |
| Premium React.js Frontend | âœ… Achieved | Glassmorphism dark theme with Framer Motion animations |
| JWT Authentication with Multi-device Support | âœ… Achieved | Symmetric JWT verification across services with device tracking |
| Dashboard with Trend Analytics | âœ… Achieved | Area charts with 30-day data and 7-day rolling averages |
| Productivity Tools (Focus Mode, Breathing) | âœ… Achieved | Pomodoro timer with tasks, 4-4-4 breathing modal |
| PDF Report Export | âœ… Achieved | jsPDF-generated reports with formatted tables |
| API Gateway Pattern | âœ… Achieved | http-proxy-middleware with pathFilter-based routing |
| Shared MongoDB with Data Integrity | âœ… Achieved | All services share cognify database with consistent schemas |

**All 10 project objectives have been successfully achieved.**

---

# CHAPTER 8: CONCLUSION AND FUTURE SCOPE

## 8.1 Conclusion

The Cognify â€“ Intelligent Student Wellness and Analytics Platform has been successfully designed, developed, and tested as a comprehensive microservices-based web application for student mental health monitoring and management.

The project demonstrates the practical application of modern software engineering principles including microservices architecture, API gateway pattern, distributed authentication, RESTful API design, responsive frontend engineering, and algorithmic wellness analysis. The platform transforms raw wellness data (study hours, sleep patterns, workload, exam schedules, and mood) into actionable insights through a proprietary stress analysis algorithm and context-aware recommendation engine.

The successful migration from a monolithic to a microservices architecture validates the approach of decomposing a web application along domain boundaries while maintaining feature parity and data consistency. The API Gateway pattern proved effective in providing location transparency, allowing the frontend to communicate with a single endpoint while the backend routing complexity is abstracted away.

Key technical achievements include:
- Four independent microservices with independent lifecycle management
- A transparent API Gateway adding only ~15ms routing latency
- A multi-factor stress algorithm covering 5 academic wellness dimensions
- A recommendation engine generating context-specific, categorized guidance
- An interactive dashboard with real-time trend visualization
- Integrated productivity tools (Pomodoro timer, breathing exercises)
- Multi-device session management with remote logout capability
- Client-side PDF report generation for data portability

The project serves both as a functional tool for student wellness management and as a comprehensive demonstration of master's-level software engineering competence.

## 8.2 Limitations

While Cognify successfully meets all its defined objectives, certain limitations exist:

1. **Self-Reported Data:** All wellness data is self-reported by the student, which introduces subjectivity and potential reporting bias. Students may under-report or over-report certain parameters.

2. **Rule-Based Algorithm:** The stress analysis uses a fixed, rule-based weighted model. While effective for common patterns, it cannot adapt to individual differences in stress response or learn from historical data.

3. **No Real-Time Notifications:** The system does not proactively alert students when their stress levels are trending upward. Users must actively check the dashboard.

4. **Single Database:** The shared database approach, while simpler, means a database failure affects all services. True microservices would use database-per-service with eventual consistency.

5. **No Mobile App:** The platform is accessible only through web browsers. A native mobile application would improve accessibility and enable features like push notifications and sensor data collection.

6. **Limited Authentication:** The system uses simple email/password authentication without OAuth2/social login, two-factor authentication, or password reset functionality.

7. **No Institutional Dashboard:** There is no administrative or faculty view that would allow institutions to monitor aggregate student wellness trends while protecting individual privacy.

## 8.3 Future Enhancements

The following enhancements are proposed for future development:

**1. Machine Learning Integration:** Replace the rule-based stress algorithm with a machine learning model (e.g., Random Forest or Neural Network) trained on historical data. This would enable personalized stress prediction that adapts to individual patterns and provides early warning alerts.

**2. Wearable Device Integration:** Integrate with smartwatches and fitness trackers (Apple Watch, Fitbit, Garmin) to automatically capture sleep data, heart rate variability, and activity levels, reducing reliance on self-reported data.

**3. Native Mobile Applications:** Develop iOS and Android applications using React Native or Flutter, enabling push notifications, offline data entry, and biometric authentication.

**4. Institutional Analytics Dashboard:** Create an anonymized, aggregate analytics dashboard for faculty and administrators to understand campus-wide wellness trends without compromising individual student privacy.

**5. Social Support Features:** Add peer support groups, anonymous chat, and community wellness challenges to create a supportive social environment around mental health.

**6. LMS Integration:** Integrate with Learning Management Systems (Moodle, Canvas, Blackboard) to automatically import exam schedules and assignment deadlines, reducing manual data entry.

**7. Message Queue Architecture:** Implement asynchronous communication using message queues (RabbitMQ or Apache Kafka) for event-driven processing, such as triggering notification services when stress levels exceed thresholds.

**8. Containerization:** Dockerize each microservice and orchestrate deployment using Docker Compose or Kubernetes for production-grade deployment, auto-scaling, and service discovery.

**9. Progressive Web App (PWA):** Convert the React frontend into a PWA to enable offline access, installability, and push notifications without requiring native app store distribution.

**10. Multi-Language Support:** Implement internationalization (i18n) to support multiple languages, making the platform accessible to non-English-speaking student populations.

---

# REFERENCES

1. Newman, S. (2021). *Building Microservices: Designing Fine-Grained Systems* (2nd ed.). O'Reilly Media.

2. Richardson, C. (2018). *Microservices Patterns: With Examples in Java*. Manning Publications.

3. American College Health Association. (2023). *National College Health Assessment III: Reference Group Executive Summary*. ACHA.

4. World Health Organization. (2022). *Mental Health and COVID-19: Early Evidence of the Pandemic's Impact*. WHO Scientific Brief.

5. MongoDB Inc. (2024). *MongoDB Atlas Documentation*. https://docs.atlas.mongodb.com/

6. Meta Open Source. (2024). *React Documentation*. https://react.dev/

7. OpenJS Foundation. (2024). *Node.js Documentation*. https://nodejs.org/docs/

8. Express.js Contributors. (2024). *Express.js Guide*. https://expressjs.com/

9. Auth0. (2023). *Introduction to JSON Web Tokens*. https://jwt.io/introduction

10. Fowler, M. (2014). *Microservices: A Definition of This New Architectural Term*. https://martinfowler.com/articles/microservices.html

11. Lazarus, R. S., & Folkman, S. (1984). *Stress, Appraisal, and Coping*. Springer Publishing Company.

12. Cirillo, F. (2018). *The Pomodoro Technique: The Acclaimed Time-Management System*. Currency.

13. Ma, X., et al. (2017). "The Effect of Diaphragmatic Breathing on Attention, Negative Affect and Stress." *Frontiers in Psychology*, 8, 874.

14. Recharts Contributors. (2024). *Recharts: A Composable Charting Library*. https://recharts.org/

15. Framer Motion Contributors. (2024). *Framer Motion Documentation*. https://www.framer.com/motion/

16. Mongoose Contributors. (2024). *Mongoose ODM Documentation*. https://mongoosejs.com/

17. Vite Contributors. (2024). *Vite: Next Generation Frontend Tooling*. https://vitejs.dev/

18. bcrypt.js Contributors. (2024). *bcrypt.js: Optimized bcrypt in JavaScript*. https://www.npmjs.com/package/bcryptjs

---

# APPENDIX A: PROJECT STRUCTURE

The complete project directory structure is organized as follows:

```
PROMJ1/
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”œâ”€â”€ api-gateway/            (API Gateway Service)
â”‚   â”‚   â”‚   â”œâ”€â”€ .env                (Port, service URLs)
â”‚   â”‚   â”‚   â”œâ”€â”€ package.json        (Dependencies)
â”‚   â”‚   â”‚   â””â”€â”€ server.js           (Gateway with proxy routing)
â”‚   â”‚   â”‚
â”‚   â”‚   â”œâ”€â”€ auth-service/           (Authentication Service)
â”‚   â”‚   â”‚   â”œâ”€â”€ .env                (Port, MongoDB URI, JWT secret)
â”‚   â”‚   â”‚   â”œâ”€â”€ package.json        (Dependencies)
â”‚   â”‚   â”‚   â”œâ”€â”€ server.js           (Express server)
â”‚   â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ authController.js
â”‚   â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ User.js
â”‚   â”‚   â”‚   â””â”€â”€ routes/
â”‚   â”‚   â”‚       â””â”€â”€ authRoutes.js
â”‚   â”‚   â”‚
â”‚   â”‚   â”œâ”€â”€ wellness-service/       (Wellness & Analytics Service)
â”‚   â”‚   â”‚   â”œâ”€â”€ .env                (Port, MongoDB URI, JWT secret)
â”‚   â”‚   â”‚   â”œâ”€â”€ package.json        (Dependencies)
â”‚   â”‚   â”‚   â”œâ”€â”€ server.js           (Express server)
â”‚   â”‚   â”‚   â”œâ”€â”€ seed.js             (Database seeder)
â”‚   â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ stressController.js
â”‚   â”‚   â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ auth.js
â”‚   â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”‚   â”‚   â”œâ”€â”€ Recommendation.js
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ StressEntry.js
â”‚   â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”‚   â”‚   â””â”€â”€ stressRoutes.js
â”‚   â”‚   â”‚   â””â”€â”€ utils/
â”‚   â”‚   â”‚       â””â”€â”€ stressEngine.js
â”‚   â”‚   â”‚
â”‚   â”‚   â””â”€â”€ user-service/           (User & Device Management Service)
â”‚   â”‚       â”œâ”€â”€ .env                (Port, MongoDB URI, JWT secret)
â”‚   â”‚       â”œâ”€â”€ package.json        (Dependencies)
â”‚   â”‚       â”œâ”€â”€ server.js           (Express server)
â”‚   â”‚       â”œâ”€â”€ controllers/
â”‚   â”‚       â”‚   â””â”€â”€ deviceController.js
â”‚   â”‚       â”œâ”€â”€ middleware/
â”‚   â”‚       â”‚   â””â”€â”€ auth.js
â”‚   â”‚       â”œâ”€â”€ models/
â”‚   â”‚       â”‚   â””â”€â”€ User.js
â”‚   â”‚       â””â”€â”€ routes/
â”‚   â”‚           â””â”€â”€ deviceRoutes.js
â”‚   â”‚
â”‚   â”œâ”€â”€ controllers/                (Original monolith - reference)
â”‚   â”œâ”€â”€ middleware/
â”‚   â”œâ”€â”€ models/
â”‚   â”œâ”€â”€ routes/
â”‚   â”œâ”€â”€ utils/
â”‚   â”œâ”€â”€ server.js
â”‚   â””â”€â”€ seed.js
â”‚
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ index.html
â”‚   â”œâ”€â”€ vite.config.js
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ src/
â”‚       â”œâ”€â”€ main.jsx
â”‚       â”œâ”€â”€ App.jsx
â”‚       â”œâ”€â”€ index.css
â”‚       â”œâ”€â”€ components/
â”‚       â”‚   â”œâ”€â”€ Navbar.jsx
â”‚       â”‚   â”œâ”€â”€ BreathingModal.jsx
â”‚       â”‚   â””â”€â”€ DeviceManagement.jsx
â”‚       â””â”€â”€ pages/
â”‚           â”œâ”€â”€ Landing.jsx
â”‚           â”œâ”€â”€ Login.jsx
â”‚           â”œâ”€â”€ Register.jsx
â”‚           â”œâ”€â”€ Dashboard.jsx
â”‚           â”œâ”€â”€ AddEntry.jsx
â”‚           â”œâ”€â”€ Recommendations.jsx
â”‚           â”œâ”€â”€ Profile.jsx
â”‚           â”œâ”€â”€ History.jsx
â”‚           â”œâ”€â”€ Resources.jsx
â”‚           â””â”€â”€ FocusMode.jsx
â”‚
â”œâ”€â”€ run_app.bat                     (Startup script for all services)
â””â”€â”€ README.md
```

---

# APPENDIX B: API DOCUMENTATION

## Authentication Endpoints

**POST /api/auth/register**
- Purpose: Create a new user account
- Request Body: name (string, required), email (string, required), password (string, required), role (string, optional), deviceName (string, optional)
- Success Response (201): result (user object), token (JWT string), deviceId (string)
- Error Response (400): message "User already exists"

**POST /api/auth/login**
- Purpose: Authenticate existing user
- Request Body: email (string, required), password (string, required), deviceName (string, optional)
- Success Response (200): result (user object), token (JWT string), deviceId (string)
- Error Response (404): message "User not found"
- Error Response (400): message "Invalid credentials"

## Wellness Endpoints (All require Authorization: Bearer token)

**POST /api/stress/entry**
- Purpose: Submit daily wellness check-in
- Request Body: studyHours (number), sleepHours (number), workload (string), examProximity (number), mood (number 1-5), note (string, optional)
- Success Response (201): entry (StressEntry object with computed score), recommendations (Recommendation object)

**GET /api/stress/history**
- Purpose: Retrieve all past wellness entries
- Success Response (200): Array of StressEntry objects sorted by date descending

**GET /api/stress/stats**
- Purpose: Get dashboard analytics data
- Success Response (200): chartData (array of last 30 entries), summary (object with avgStress, avgSleep, avgStudy, latestStress, latestLevel, examProximity)

**GET /api/stress/recommendations/latest**
- Purpose: Get most recent recommendations
- Success Response (200): Recommendation object with suggestions array

## Device Management Endpoints (All require Authorization: Bearer token)

**GET /api/user/devices** â€” List all user devices
**POST /api/user/devices/remove** â€” Remove device (body: deviceId)
**POST /api/user/devices/rename** â€” Rename device (body: deviceId, deviceName)
**POST /api/user/devices/primary** â€” Set primary device (body: deviceId)
**POST /api/user/devices/logout-device** â€” Logout from device (body: deviceId)
**POST /api/user/devices/logout-others** â€” Logout from all except current (body: currentDeviceId)

---

# APPENDIX C: INSTALLATION AND SETUP GUIDE

## Prerequisites
- Node.js v18 or higher (https://nodejs.org/)
- npm (included with Node.js)
- Git (https://git-scm.com/)
- Active internet connection (for MongoDB Atlas)

## Step 1: Clone or Extract the Project
Extract the project files to a directory of your choice.

## Step 2: Install Dependencies
Open a terminal and run the following commands for each service:

For API Gateway: Navigate to backend/services/api-gateway and run npm install
For Auth Service: Navigate to backend/services/auth-service and run npm install
For Wellness Service: Navigate to backend/services/wellness-service and run npm install
For User Service: Navigate to backend/services/user-service and run npm install
For Frontend: Navigate to frontend and run npm install

## Step 3: Configure Environment Variables
Each service has a .env file with the following configuration:
- PORT: The port number for the service
- MONGO_URI: MongoDB Atlas connection string
- JWT_SECRET: Secret key for JWT token signing (must be same across all services)

## Step 4: Start the Application
Option A: Run the run_app.bat script (Windows) â€” this starts all services automatically.
Option B: Start each service manually in separate terminals using npm run dev.

## Step 5: Access the Application
Open a web browser and navigate to http://localhost:5173 to access the Cognify platform.

## Step 6: Verify Services
Navigate to http://localhost:5000/health to verify all microservices are running and connected.

---

**END OF REPORT**

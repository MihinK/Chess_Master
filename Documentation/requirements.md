# Software Requirements Specification: Chess Academy Platform

## 1. Project Overview
* **Project Name:** Chess Academy Management & Gaming Platform
* **Purpose:** To provide a unified web platform that combines professional academy management (students, payments, tournaments) with a high-performance, real-time chess playing environment.
* **Target Audience:** Academy Administrators, Coaches, and Students.

---

## 2. User Roles
* **Student:** Can play games, solve puzzles, view lessons, participate in tournaments, and track personal progress.
* **Coach:** Can manage assigned students, assign homework (FEN positions), spectate live games, and broadcast lessons.
* **Super Admin:** Has full system access, including financial records, user management, and global configurations.

---

## 3. Functional Requirements

### 3.1. Module: Authentication & User Management
* **FR-001 Login/Signup:** Support for email/password login and Social Auth (Google).
* **FR-002 Role-Based Access Control (RBAC):** Distinct interfaces and API permissions for Students, Coaches, and Admins.
* **FR-003 Profile Management:** Users can update personal details. Students display current ELO rating and match history.
* **FR-004 Subscription Locking:** System must automatically restrict access to "Play" features if a student's fee payment status is "Overdue" in the database.

### 3.2. Module: Student Portal (The Client App)
* **FR-005 Play vs Computer:** * Integration with Stockfish Engine.
  * Adjustable difficulty levels (ELO 800 – 2500).
  * Undo move capability (vs Computer only).
* **FR-006 Real-Time PvP (Player vs Player):**
  * "Quick Match" button to find an available opponent within the academy.
  * Ability to challenge a specific friend via invite link.
* **FR-007 Game Interface:**
  * Interactive chessboard with legal move highlighting.
  * Move history list (PGN notation).
  * Captured pieces display.
  * Game clock/timer (Blitz, Rapid, Classical controls).
* **FR-008 Post-Game Analysis:**
  * Review board state after game completion.
  * "Evaluation Bar" showing win probability using client-side Stockfish.
* **FR-009 Puzzles:** Daily chess tactics/puzzles where users must find the best move.

### 3.3. Module: Admin & Academy Portal
* **FR-010 User Management:** CRUD (Create, Read, Update, Delete) operations for students and coaches.
* **FR-011 Bulk Import:** Ability to upload a CSV file to register multiple students at once.
* **FR-012 Tournament Manager:**
  * Create tournaments with start/end times.
  * Automated pairing (Swiss System or Round Robin).
  * Live leaderboard updating in real-time.
* **FR-013 Financials:** Dashboard to track fee payments, mark students as "Paid," and view revenue reports.
* **FR-014 Broadcast/Spectator Mode:** Coaches can enter any active game room to watch in real-time or take control of a board to demonstrate a concept to a group of students.

### 3.4. Module: Game Engine Logic
* **FR-015 Move Validation:** Server must validate every move against standard chess rules (Check, Checkmate, En Passant, Castling) before accepting it.
* **FR-016 Cheat Detection (Basic):** Server must reject moves made faster than human limit (e.g., <100ms consistently) or moves sent after the timer has expired.
* **FR-017 Reconnection:** If a user disconnects, they must be able to rejoin the game within a grace period (e.g., 60 seconds) and restore the board state.

---

## 4. Non-Functional Requirements (NFR)

### 4.1. Performance
* **NFR-001 Latency:** Move transmission between players should occur within <200ms under normal network conditions.
* **NFR-002 Scalability:** The system must support at least 500 concurrent active games without server degradation.
* **NFR-003 Database Strategy (Hot/Cold):**
  * *Hot Data (Active Games):* Must be stored in-memory (Redis) for speed.
  * *Cold Data (Finished Games):* Must be flushed to MongoDB for permanent storage only after the game ends.

### 4.2. Reliability
* **NFR-004 State Recovery:** In the event of a server restart, active games must not be lost (persist game state in Redis).
* **NFR-005 Client Engine:** The Stockfish engine must run in a separate Web Worker thread to prevent the UI from freezing during calculations.

### 4.3. Security
* **NFR-006 Data Integrity:** Moves are validated on the server-side to prevent client-side manipulation (e.g., "teleporting" pieces).
* **NFR-007 Authentication:** Use JWT (JSON Web Tokens) for stateless, secure API authentication.

---

## 5. Technical Stack Specification

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | **React.js + Vite** | High-performance SPA (Single Page Application). |
| **Language** | **TypeScript** | Used for both Frontend and Backend to share chess types/logic. |
| **Backend Framework** | **NestJS** | Enterprise-grade Node.js framework (replaces standard Express). |
| **Database** | **MongoDB** | Document store for Users, Payments, and Game History (PGN). |
| **In-Memory Store** | **Redis** | Used for managing *active* game states, socket sessions, and matchmaking queues. |
| **Real-Time Engine** | **Socket.io** | WebSocket library for bi-directional event communication. |
| **Chess Engine** | **Stockfish.wasm** | WebAssembly version of Stockfish running **client-side** in the browser. |
| **Chess Logic** | **Chess.js** | Library for move generation and validation (shared on client & server). |
| **UI Component** | **react-chessboard** | Pre-built board UI component. |
| **Infrastructure** | **Docker** | Containerization for consistent deployment. |
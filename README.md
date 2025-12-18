🗳️ Voting Application (Poll App)

This project is a full-stack Voting / Polling Application that allows users to create polls, participate in voting, and view live voting results with percentages. The application is designed with a clear separation of concerns, scalable state management, and a responsive user interface.

The frontend is built using Angular (Standalone Components + Signals), while the backend provides REST APIs to manage polls, votes, and users. The system ensures that users can vote only once per poll and supports both single-select and multi-select voting based on poll configuration.

✨ Key Features

User authentication and identity-based voting

Create polls with multiple options

Support for single-choice and multiple-choice polls

Prevents multiple votes from the same user

Real-time UI updates after voting

Displays vote percentages with progress bars

Clean state management using Angular Signals

Defensive handling of backend data for stability

Scalable and maintainable architecture

🧠 Application Architecture

The project follows a clean and predictable architecture:

Components handle UI and user interactions

Services communicate with backend APIs

State (Signals) store and manage application data

Backend acts as the single source of truth for votes

This separation avoids circular dependencies and makes the codebase easy to extend and debug.

🛠️ Tech Stack
Frontend

Angular (Standalone Components)

Angular Signals (State Management)

Angular Material (UI Components)

TypeScript

Backend

Node.js

Express.js

MongoDB (Mongoose)

REST APIs

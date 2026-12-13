\# SmartSpend – Personal Expense Tracker



SmartSpend is a full-stack personal expense tracking application built using Java Spring Boot and React. It helps users manage their income and expenses, monitor spending habits, and understand their financial activity through interactive reports and dashboards.



\## Live Demo



\[Open SmartSpend](https://smart-spend-personal-expense-tracke.vercel.app/)



\## Features



\- User registration and login

\- Secure authentication using JWT

\- Add, view, update, and delete expenses

\- Manage income and expenses

\- Dashboard with financial summaries

\- Monthly income vs. expense reports

\- Category-wise expense visualization

\- Daily expense summaries

\- Monthly and yearly report filters

\- Responsive React frontend

\- RESTful API integration



\## Technology Stack



\*\*Backend\*\*

\- Java 21

\- Spring Boot

\- Spring Security

\- Spring Data JPA

\- Hibernate

\- JWT Authentication

\- Maven



\*\*Frontend\*\*

\- React

\- JavaScript

\- Vite

\- Axios

\- Chart.js

\- HTML5

\- CSS3



\*\*Database and Deployment\*\*

\- MySQL-compatible TiDB Cloud

\- Vercel (Frontend)

\- Backend deployment hosting



\## Project Structure



```text

SmartSpend/

├── backend/

│   └── src/

│       └── main/

│           ├── java/com/smartspend/

│           │   ├── config/

│           │   ├── controller/

│           │   ├── dto/

│           │   ├── entity/

│           │   ├── enums/

│           │   ├── exception/

│           │   ├── repository/

│           │   └── service/

│           └── resources/

├── frontend/

│   └── src/

│       ├── api/

│       ├── components/

│       ├── pages/

│       └── services/

└── README.md

```



\## Run Locally



\### Prerequisites



\- Java 21

\- Maven

\- Node.js and npm

\- MySQL-compatible database



\### 1. Clone the repository



```bash

git clone https://github.com/Raj-gore/SmartSpend-Personal-Expense-Tracker.git

cd SmartSpend-Personal-Expense-Tracker

```



\### 2. Configure the backend



Configure the following environment variables according to your database and JWT configuration:



```text

DB\_USERNAME=your\_database\_username

DB\_PASSWORD=your\_database\_password

JWT\_SECRET=your\_secure\_jwt\_secret

```



Set the required database connection properties in the backend configuration.



\### 3. Run the backend



```bash

cd backend

mvn spring-boot:run

```



\### 4. Configure and run the frontend



Open another terminal:



```bash

cd frontend

npm install

```



Create a frontend `.env` file:



```env

VITE\_API\_BASE\_URL=http://localhost:8080/api

```



Start the frontend:



```bash

npm run dev

```



Open the local URL displayed by Vite in your browser.



\## Security



\- Passwords should be stored using secure password hashing.

\- JWT-based authentication protects secured API endpoints.

\- Sensitive credentials are managed through environment variables.

\- Environment files and secrets should not be committed to GitHub.



\## Author



\*\*Raj Gore\*\*



\- GitHub: \[Raj-gore](https://github.com/Raj-gore)

\- LinkedIn: \[Raj Gore](https://www.linkedin.com/in/raj-gore-74727034b/)



\---



\*SmartSpend – Track your expenses. Understand your spending. Manage your money.\*




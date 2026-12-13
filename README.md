# SmartSpend – Personal Expense Tracker

SmartSpend is a full-stack personal expense tracking application that helps users manage their income and expenses, monitor spending habits, and view financial summaries through an interactive dashboard.

**Live Demo:** [Open SmartSpend](https://smart-spend-personal-expense-tracke.vercel.app/)

**GitHub Repository:** [SmartSpend – Personal Expense Tracker](https://github.com/Raj-gore/SmartSpend-Personal-Expense-Tracker)

---

## Features

- **User Authentication:** Register and log in securely using JWT-based authentication.
- **Expense Management:** Add, view, update, and delete expense records.
- **Income Tracking:** Record and monitor income.
- **Dashboard:** View an overview of income and expenses.
- **Monthly Reports:** Analyze monthly financial activity.
- **Category-wise Analysis:** Visualize expenses by category using charts.
- **Daily Summary:** Review daily spending activity.
- **Date Filters:** Filter financial reports by month and year.
- **Responsive Frontend:** Access the application through a React-based user interface.

---

## Technology Stack

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- JWT Authentication
- Maven

### Frontend
- React
- JavaScript
- Vite
- Axios
- Chart.js
- HTML5
- CSS3

### Database
- TiDB Cloud
- MySQL

### Deployment
- Frontend: Vercel
- Backend: Deployed Spring Boot application

---

## Project Structure

```text
SmartSpend/
│
├── backend/
│   ├── src/main/java/com/smartspend/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── enums/
│   │   ├── exception/
│   │   ├── repository/
│   │   └── service/
│   │
│   ├── src/main/resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │
│   └── package.json
│
└── README.md
```

---

## Getting Started

Follow these steps to run SmartSpend locally.

### Prerequisites

Install the following:

- Java 21
- Maven
- Node.js and npm
- MySQL-compatible database

### 1. Clone the Repository

```bash
git clone https://github.com/Raj-gore/SmartSpend-Personal-Expense-Tracker.git
cd SmartSpend-Personal-Expense-Tracker
```

### 2. Configure Backend Environment Variables

Configure the following environment variables before starting the backend:

```text
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
JWT_SECRET=your_secure_jwt_secret
```

The database URL is configured in:

`backend/src/main/resources/application.properties`

Update it if you are using a different database.

### 3. Run the Backend

Open a terminal:

```bash
cd backend
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

On macOS/Linux:

```bash
./mvnw spring-boot:run
```

The backend will start on:

```text
http://localhost:8080
```

### 4. Configure and Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## Security

- JWT-based authentication.
- Spring Security for protecting backend endpoints.
- Passwords and database credentials are not stored in source code.
- Sensitive configuration is managed through environment variables.

---

## Future Improvements

- Budget planning and spending limits.
- Export financial reports.
- More advanced financial analytics.
- Improved dashboard visualizations.

---

## Author

**Raj Gore**

- GitHub: [Raj-gore](https://github.com/Raj-gore)
- LinkedIn: [Raj Gore](https://www.linkedin.com/in/raj-gore-74727034b/)

---

If you find this project useful, consider giving the repository a star!
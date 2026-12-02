<<<<<<< HEAD
# Employee Management System

A beginner-friendly full-stack Employee Management System built with Angular 20, ASP.NET Core 10 Web API, Entity Framework Core 10, and SQL Server.

## Features
- View, search, add, edit, and delete employees
- Department selection
- Form validation
- REST API with Swagger
- SQL Server persistence using EF Core
- Seed departments and sample employees on first run

## Requirements
- .NET 10 SDK
- Node.js 20.19+ or 22.12+
- Angular CLI 20 (`npm install -g @angular/cli@20`)
- SQL Server Express / Developer / LocalDB
- Visual Studio 2022 (latest updates) or VS Code

## 1. Configure the database
Open `backend/EmployeeManagement.Api/appsettings.json` and update `ConnectionStrings:DefaultConnection` if your SQL Server instance differs.

Default connection string:
`Server=(localdb)\\MSSQLLocalDB;Database=EmployeeManagementDb;Trusted_Connection=True;TrustServerCertificate=True;`

For SQL Server Express, use something like:
`Server=localhost\\SQLEXPRESS;Database=EmployeeManagementDb;Trusted_Connection=True;TrustServerCertificate=True;`

## 2. Run the backend
Open a terminal in `backend/EmployeeManagement.Api`:

```bash
dotnet restore
dotnet run
```

The API creates the database and seeds sample data automatically on startup.
Swagger URL is printed in the terminal; usually `https://localhost:7xxx/swagger`.

## 3. Run the Angular frontend
Open a second terminal in `frontend`:

```bash
npm install
npm start
```

Open `http://localhost:4200`.

If the API URL differs from `https://localhost:7148/api`, update `frontend/src/app/services/employee.service.ts`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List employees (optional `?search=`) |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| GET | `/api/departments` | List departments |

## Project structure
```text
EmployeeManagementSystem/
├── backend/EmployeeManagement.Api/
└── frontend/
```

## Important
This is a portfolio starter project, not a production HR/payroll system. Before production use, add authentication/authorization, audit logs, pagination, automated tests, and secure deployment configuration. Do not commit real credentials or secrets.
=======
# EmployeeManagementSystem
>>>>>>> e760baecd87f93874a8b160f69a94285a56ea3f6

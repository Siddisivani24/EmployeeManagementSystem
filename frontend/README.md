# PeopleDesk – Employee Management Frontend

Angular 20 standalone application with Angular Router and a responsive admin dashboard.

## Pages
- `/dashboard` – organisation overview and recent employees
- `/employees` – employee directory, search, edit and delete
- `/employees/add` – create employee
- `/employees/edit/:id` – edit employee
- `/employees/:id` – employee profile
- `/departments` – department overview

## Run locally

1. Install a supported Node.js LTS release (prefer Node.js 22 LTS).
2. Open this folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
npm start
```

4. Browse to `http://localhost:4200`.
5. Keep the .NET API running at `https://localhost:7148`.

The API base URL is configured in `src/app/services/employee.service.ts`.

## Notes
- `node_modules` is intentionally not included. Run `npm install` after extracting.
- The frontend expects the existing API endpoints `/api/employees` and `/api/departments`.

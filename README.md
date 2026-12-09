\# FinPay – Payment Management Platform



A full-stack payment management application built with ASP.NET Core, React, Entity Framework Core, and MySQL.



FinPay demonstrates how merchants and payment operations can be managed through a RESTful API and a modern web application. It focuses on merchant management, payment creation, business rules, server-side validation, and relational data persistence.



\## Key Features



\### Merchant Management

\- Create and retrieve merchants.

\- Merchant email validation.

\- Track merchant verification status.

\- Manage merchant activation status.

\- Validate merchant eligibility before payment creation.



\### Payment Management

\- Create payments.

\- Retrieve all payments.

\- Retrieve individual payments by ID.

\- Automatically generate unique payment references.

\- Assign an initial Pending status to new payments.

\- Validate payment amounts and currencies.

\- Associate payments with merchants.



\### Payment Validation

\- Prevent payments for non-existent merchants.

\- Prevent payments from inactive merchants.

\- Prevent payments from unverified merchants.

\- Validate payment amounts.

\- Support EUR, USD, and GBP currencies.



\## Technology Stack



| Category | Technologies |

|---|---|

| Backend | C#, ASP.NET Core, .NET 9 |

| API | RESTful API, Swagger / OpenAPI |

| ORM | Entity Framework Core |

| Database | MySQL 8 |

| Frontend | React, Vite, JavaScript |

| Version Control | Git, GitHub |



\## Project Architecture



FinPay follows a separated frontend and backend architecture.



\- \*\*FinPay.Api:\*\* ASP.NET Core Web API responsible for API endpoints, business logic, validation, and database operations.

\- \*\*finpay-frontend:\*\* React application providing the frontend interface.

\- \*\*MySQL:\*\* Relational database used for persistent data storage.

\- \*\*Entity Framework Core:\*\* ORM used for database access and migrations.



\## Project Structure



```text

FinPay/

├── FinPay.Api/

│   ├── Controllers/

│   ├── Data/

│   ├── DTOs/

│   ├── Models/

│   ├── Enums/

│   ├── Migrations/

│   ├── Program.cs

│   └── appsettings.json

│

├── finpay-frontend/

│   ├── src/

│   ├── public/

│   └── package.json

│

├── FinPay.sln

└── README.md

```



\## Database Design



FinPay uses MySQL with Entity Framework Core for data persistence


\# FinPay – Payment Management Platform



A full-stack payment management platform built with \*\*ASP.NET Core, React, Entity Framework Core, and MySQL\*\*.



FinPay is designed to manage merchants and payment operations through a RESTful API and a modern web application. The project demonstrates backend development, business logic implementation, data validation, relational database management, and frontend integration.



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

\- Assign an initial `Pending` status to new payments.

\- Validate payment amounts and currencies.

\- Associate payments with merchants.



\### Business Logic \& Validation

\- Prevent payments for non-existent merchants.

\- Prevent payments from inactive merchants.

\- Prevent payments from unverified merchants.

\- Validate payment amounts using data annotations.

\- Support EUR, USD, and GBP currencies.

\- Use DTOs to control API request validation.



\## Technology Stack



| Category | Technologies |

|---|---|

| Backend | C#, ASP.NET Core, .NET 9 |

| API | RESTful API, Swagger / OpenAPI |

| ORM | Entity Framework Core |

| Database | MySQL 8 |

| Frontend | React, Vite, JavaScript |

| Version Control | Git, GitHub |



\## Architecture



FinPay follows a separated frontend and backend architecture.



\- \*\*FinPay.Api:\*\* ASP.NET Core Web API responsible for controllers, business logic, request validation, and database operations.

\- \*\*finpay-frontend:\*\* React application providing the user interface.

\- \*\*MySQL:\*\* Relational database for persistent data storage.

\- \*\*Entity Framework Core:\*\* ORM used for database access and schema migrations.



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

│   ├── Repositories/

│   ├── Services/

│   ├── Properties/

│   └── Program.cs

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



FinPay uses \*\*MySQL\*\* with \*\*Entity Framework Core\*\* for relational data persistence and database migrations.



\### Merchants



Stores merchant information, including:



\- `Id` – Unique merchant identifier.

\- `Name` – Merchant name.

\- `Email` – Merchant email address.

\- `IsVerified` – Merchant verification status.

\- `IsActive` – Merchant activation status.



\### Payments



Stores payment information, including:



\- `Id` – Unique payment identifier.

\- `MerchantId` – Associated merchant identifier.

\- `Amount` – Payment amount.

\- `Currency` – Payment currency.

\- `Status` – Current payment status.

\- `Reference` – Unique payment reference.

\- `CreatedAt` – Payment creation timestamp.



\## Payment Statuses



The application defines the following payment statuses:



\- `Pending`

\- `Processing`

\- `Succeeded`

\- `Failed`

\- `Cancelled`

\- `Refunded`



Newly created payments are assigned an initial `Pending` status.



\## API Documentation



FinPay provides RESTful API endpoints for merchant and payment management.



Swagger / OpenAPI is integrated to provide interactive API documentation, allowing developers to:



\- Explore available API endpoints.

\- Inspect request and response models.

\- Submit API requests.

\- Test API operations.



\## Getting Started



\### Prerequisites



Make sure you have installed:



\- .NET 9 SDK

\- MySQL 8

\- Node.js and npm

\- Git



\### 1. Clone the Repository



```bash

git clone https://github.com/Alisa-Shala/FinPay.git

cd FinPay

```



\### 2. Configure the Database



Create a MySQL database named `finpaydb`.



Configure the database connection using .NET User Secrets:



```powershell

dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost;Port=3306;Database=finpaydb;User=YOUR\_USER;Password=YOUR\_PASSWORD;" --project .\\FinPay.Api

```



Replace the database credentials with your local MySQL credentials.



\### 3. Apply Database Migrations



```powershell

dotnet ef database update --project .\\FinPay.Api

```



\### 4. Run the Backend



```powershell

dotnet run --project .\\FinPay.Api

```



\### 5. Access Swagger



Open the Swagger URL displayed in your terminal.



Example:



```text

http://localhost:5186/swagger

```



The actual URL and port may differ depending on your configuration.



\### 6. Run the Frontend



Open another terminal:



```bash

cd finpay-frontend

npm install

npm run dev

```



Open the local URL provided by Vite.



\## Project Goals



This project demonstrates practical software engineering skills, including:



\- Backend development with ASP.NET Core.

\- RESTful API design and implementation.

\- Relational database modeling.

\- Entity Framework Core and database migrations.

\- Business logic and server-side validation.

\- Frontend and backend integration.

\- Version control using Git and GitHub.



\## Author



\*\*Alisa Shala\*\*



\[GitHub – Alisa-Shala](https://github.com/Alisa-Shala)


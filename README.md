\# FinPay – Payment Management Platform



FinPay is a full-stack payment management application designed to simulate core payment operations between merchants and customers.



The project demonstrates backend development, REST API design, database management, data validation, and frontend integration using modern technologies.



\## Features



\- Merchant management

\- Payment creation and management

\- Payment status tracking

\- Input validation using DTOs

\- Relational database management

\- RESTful API endpoints

\- Interactive API documentation with Swagger

\- React-based frontend



\## Tech Stack



\*\*Backend\*\*

\- C#

\- .NET 9

\- ASP.NET Core Web API

\- Entity Framework Core



\*\*Database\*\*

\- MySQL 8

\- Pomelo.EntityFrameworkCore.MySql



\*\*Frontend\*\*

\- React

\- Vite

\- JavaScript



\*\*Tools\*\*

\- Visual Studio / VS Code

\- Swagger / OpenAPI

\- Git \& GitHub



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



\## Getting Started



\### Prerequisites



\- .NET 9 SDK

\- MySQL 8

\- Node.js and npm



\### 1. Clone the repository



```bash

git clone https://github.com/Alisa-Shala/FinPay.git

cd FinPay

```



\### 2. Configure the database



Create a MySQL database named `finpaydb`.



Configure the connection string using .NET User Secrets:



```powershell

dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost;Port=3306;Database=finpaydb;User=YOUR\_USER;Password=YOUR\_PASSWORD;" --project .\\FinPay.Api

```



Replace the database credentials with your own local MySQL credentials.



\### 3. Apply database migrations



```powershell

dotnet ef database update --project .\\FinPay.Api

```



\### 4. Run the backend



```powershell

dotnet run --project .\\FinPay.Api

```



\### 5. Access Swagger



Open the local Swagger URL displayed in the terminal.



Example:



`http://localhost:5186/swagger`



\### 6. Run the frontend



Open another terminal:



```bash

cd finpay-frontend

npm install

npm run dev

```



Open the local frontend URL displayed by Vite.



\## API Overview



The application provides REST API endpoints for managing merchants and payments.



Main resources:



\- Merchants

\- Payments



API requests and responses can be explored and tested through Swagger UI.



\## Database



FinPay uses MySQL with Entity Framework Core for data persistence and database migrations.



Main tables:



\- `merchants`

\- `payments`



\## Purpose



This project was developed to demonstrate practical full-stack software engineering skills, including API development, relational database design, backend validation, and frontend integration.



\## Author



\*\*Alisa Shala\*\*



GitHub: \[Alisa-Shala](https://github.com/Alisa-Shala)


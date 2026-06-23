This repository contains the solution for KodeCamp Stage 4 Node.js task. The project demonstrates how to build a REST API using **NestJS** with full CRUD operations, input validation, and interactive API documentation using Swagger.



## Task Included

### Todo CRUD API with NestJS

A fully functional REST API that allows users to manage a list of todos. The API is built using NestJS and stores todo data in an in-memory list (array). It includes input validation and auto-generated Swagger documentation.



## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| GET | `/todos/{id}` | Get a single todo by id |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/{id}` | Update an existing todo |
| DELETE | `/todos/{id}` | Delete a todo |



## Todo Object Structure

Each todo has the following fields:

```json
{
  "id": 1,
  "title": "Learn NestJS",
  "description": "Study CRUD operations",
  "status": "pending"
}
```

The `status` field only accepts these three values:

```
pending
in-progress
completed
```

---

## Example Usage

### Create a Todo

**POST** `http://localhost:3000/todos`

Request body:

```json
{
  "title": "Learn NestJS",
  "description": "Study CRUD operations",
  "status": "pending"
}
```

Response:

```json
{
  "id": 1,
  "title": "Learn NestJS",
  "description": "Study CRUD operations",
  "status": "pending"
}
```

### Update a Todo

**PUT** `http://localhost:3000/todos/1`

Request body:

```json
{
  "status": "completed"
}
```

Response:

```json
{
  "id": 1,
  "title": "Learn NestJS",
  "description": "Study CRUD operations",
  "status": "completed"
}
```

### Delete a Todo

**DELETE** `http://localhost:3000/todos/1`

Response:

```json
{
  "message": "Todo with id 1 deleted successfully"
}
```



## Project Structure

```
src/
├── todos/
│   ├── dto/
│   │   ├── create-todo.dto.ts
│   │   └── update-todo.dto.ts
│   ├── entities/
│   │   └── todo.entity.ts
│   ├── enums/
│   │   └── todo-status.enum.ts
│   ├── todos.controller.ts
│   ├── todos.module.ts
│   └── todos.service.ts
├── app.module.ts
└── main.ts
```



## Concepts Covered

* NestJS project structure
* Modules, Controllers, and Services
* CRUD operations
* HTTP methods (GET, POST, PUT, DELETE)
* Storing data in an in-memory list (array)
* Route parameters and request body
* DTOs (Data Transfer Objects)
* Input validation using `class-validator`
* Enum types for restricted field values
* Swagger


## Technologies Used

* TypeScript
* Node.js
* NestJS
* class-validator
* class-transformer
* Swagger (OpenAPI)
* Git & GitHub



## How to Run the Project

1. Clone the repository

```bash
git clone https://github.com/gracequaye1/Node.js-Kodecamp-Task4.git
```

2. Navigate into the project folder

```bash
cd nestjs-todo-api
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run start:dev
```

5. View the API in your browser

```
http://localhost:3000/todos
```

6. Open the interactive Swagger docs

```
http://localhost:3000/api
```



## Learning Outcomes

Through this project, I learned how to:

* Build a REST API using NestJS
* Organise code using Modules, Controllers, and Services
* Implement all four CRUD operations
* Validate incoming request data using DTOs and class-validator
* Use enums to restrict field values
* Auto-generate interactive API documentation with Swagger
* Store and manage data using an in-memory array



## Author

Grace Okailey Quaye
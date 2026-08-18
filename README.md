<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```
# Library Management REST API

A simple REST API for managing books in a library. This project is built using **NestJS** and **TypeScript** and demonstrates CRUD operations, query parameters, HTTP methods, and request/response handling.

## Technologies Used

* Node.js
* NestJS
* TypeScript
* REST API
* Postman for API testing

## Project Setup

Clone the repository and install the dependencies:

```bash
npm install
```

## How to Run the Project

Start the application in development/watch mode:

```bash
npm run start:dev
```

The API will run at:

```text
http://localhost:3000
```

## Implemented APIs

| Method | Endpoint                      | Description              |
| ------ | ----------------------------- | ------------------------ |
| GET    | `/books`                      | Get all books            |
| GET    | `/books/:id`                  | Get a book by ID         |
| GET    | `/books?category=Programming` | Filter books by category |
| POST   | `/books`                      | Create a new book        |
| PUT    | `/books/:id`                  | Update a book            |
| DELETE | `/books/:id`                  | Delete a book            |

---

## 1. Get All Books

### Request

```http
GET http://localhost:3000/books
```

### Response

```json
[
  {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "isbn": "9780132350884",
    "category": "Programming",
    "available": true
  },
  {
    "id": 2,
    "title": "Python Crash Course",
    "author": "Eric Matthes",
    "isbn": "9781593279288",
    "category": "Programming",
    "available": true
  }
]
```

### Status Code

```text
200 OK
```

---

## 2. Get Book by ID

### Request

```http
GET http://localhost:3000/books/1
```

### Response

```json
{
  "id": 1,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "9780132350884",
  "category": "Programming",
  "available": true
}
```

### Status Code

```text
200 OK
```

If the requested book does not exist:

```http
GET http://localhost:3000/books/999
```

the API returns:

```json
{
  "message": "Book not found",
  "error": "Not Found",
  "statusCode": 404
}
```

---

## 3. Filter Books by Category

The API supports a `category` query parameter.

### Request

```http
GET http://localhost:3000/books?category=Programming
```

### Response

```json
[
  {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "isbn": "9780132350884",
    "category": "Programming",
    "available": true
  },
  {
    "id": 2,
    "title": "Python Crash Course",
    "author": "Eric Matthes",
    "isbn": "9781593279288",
    "category": "Programming",
    "available": true
  }
]
```

### Status Code

```text
200 OK
```

---

## 4. Create a New Book

### Request

```http
POST http://localhost:3000/books
```

### Request Body

```json
{
  "title": "Artificial Intelligence",
  "author": "Stuart Russell",
  "isbn": "9780134610993",
  "category": "AI",
  "available": true
}
```

### Response

```json
{
  "id": 6,
  "title": "Artificial Intelligence",
  "author": "Stuart Russell",
  "isbn": "9780134610993",
  "category": "AI",
  "available": true
}
```

### Status Code

```text
200 OK
```

---

## 5. Update a Book

### Request

```http
PUT http://localhost:3000/books/6
```

### Request Body

```json
{
  "available": false
}
```

### Response

```json
{
  "id": 6,
  "title": "Artificial Intelligence",
  "author": "Stuart Russell",
  "isbn": "9780134610993",
  "category": "AI",
  "available": false
}
```

### Status Code

```text
200 OK
```

---

## 6. Delete a Book

### Request

```http
DELETE http://localhost:3000/books/6
```

### Response

```text
successfully deleted
```

### Status Code

```text
200 OK
```

---

## Book Data Structure

Each book contains the following fields:

| Field       | Type    | Description                             |
| ----------- | ------- | --------------------------------------- |
| `id`        | number  | Unique identifier of the book           |
| `title`     | string  | Title of the book                       |
| `author`    | string  | Author of the book                      |
| `isbn`      | string  | ISBN of the book                        |
| `category`  | string  | Category of the book                    |
| `available` | boolean | Indicates whether the book is available |

## HTTP Methods Used

* **GET** — Retrieve books
* **POST** — Create a new book
* **PUT** — Update an existing book
* **DELETE** — Delete a book

## HTTP Status Codes

The API uses HTTP status codes to indicate the result of requests.

| Status Code     | Meaning                        |
| --------------- | ------------------------------ |
| `200 OK`        | Request completed successfully |
| `404 Not Found` | Requested book does not exist  |

## Testing

The APIs were tested using **Postman**.

The project does not include a frontend or authentication because they are not required for this assignment.



## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

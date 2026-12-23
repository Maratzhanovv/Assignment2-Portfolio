**Assignment 2**

**Personal Portfolio Management System**

**Student:** Magzhan Assankhan

**Group:** SE-2512

**1. Objective**

The main goal of this assignment is to create a backend application using Node.js and Express.js. The application allows users to create, read, update and delete personal profiles.

I also learned how to use MVC architecture, routing, middleware and error handling.

**2. Project Setup**

First, I created a Node.js project and installed Express using the following commands.

npm init -y

npm install express

To start the server, I used the following command.

node app.js

The server runs on http://localhost:3000.

![Setup](./screenshots/setup.png)

**3. Project Structure**

I divided my project into separate folders to make the code easier to understand and manage.

**Models** store and manage profile information.

**Controllers** process requests and return responses.

**Routes** define API endpoints.

**Middleware** validates incoming data and logs requests.

**app.js** starts the server and connects all components.

![Structure](./screenshots/structure.png)

**4. MVC Architecture**

**Model**

The model stores profile information in a JavaScript array. It contains functions for creating, finding, updating and deleting profiles.

**Controller**

The controller receives requests, calls model functions and returns JSON responses with appropriate HTTP status codes.

**Routes**

I used express.Router() to create separate routes for profile management.

**Middleware**

I created two middleware functions.

The logger middleware displays the HTTP method and URL in the terminal.

The validation middleware checks required fields before creating or updating a profile.

I also used express.json() to process JSON request bodies.

**5. API Endpoints**

GET /api/profiles retrieves all profiles.

GET /api/profiles/:id retrieves a specific profile.

POST /api/profiles creates a new profile.

PUT /api/profiles/:id updates an existing profile.

DELETE /api/profiles/:id deletes a profile.

**6. Testing with Postman**

I used Postman to test the functionality of my application and check HTTP status codes.

**6.1 Get All Profiles**

This request returns all profiles stored in the array.

GET http://localhost:3000/api/profiles

Status code: 200 OK

![Get All Profiles](./screenshots/getAll.png)

**6.2 Get Profile by ID**

This request returns a specific profile using its ID.

GET http://localhost:3000/api/profiles/1

Status code: 200 OK

![Get Profile](./screenshots/getById.png)

**6.3 Create a New Profile**

I sent JSON data using the POST method to create a new profile. The server automatically generated a new ID.

POST http://localhost:3000/api/profiles

Status code: 201 Created

![Create Profile](./screenshots/post.png)

**6.4 Update a Profile**

I used the PUT method to update the professional title, biography and skills of an existing profile.

PUT http://localhost:3000/api/profiles/3

Status code: 200 OK

![Update Profile](./screenshots/put.png)

**6.5 Delete a Profile**

I used the DELETE method to remove a profile from the array.

DELETE http://localhost:3000/api/profiles/3

Status code: 200 OK

![Delete Profile](./screenshots/delete.png)

**7. Error Handling**

**7.1 Bad Request**

I sent a request without all required fields to check the validation middleware.

The server should reject the request because some required fields are missing.

Status code: 400 Bad Request

![Bad Request](./screenshots/error400.png)

**7.2 Profile Not Found**

I requested a profile with an ID that does not exist.

GET http://localhost:3000/api/profiles/999

Status code: 404 Not Found

![Profile Not Found](./screenshots/error404.png)

**7.3 Unknown Route**

I sent a request to an endpoint that does not exist in my application.

GET http://localhost:3000/api/test

Status code: 404 Not Found

![Unknown Route](./screenshots/unknown.png)

**7.4 Internal Server Error**

I implemented centralized error handling middleware to handle unexpected server errors and return JSON responses.

Status code: 500 Internal Server Error

![Internal Server Error](./screenshots/error500.png)

**8. Technologies Used**

Node.js

Express.js

JavaScript

Postman

Visual Studio Code

GitHub

**9. Conclusion**

In this assignment, I created a personal portfolio management system using Node.js and Express.js.

I learned how to organize a backend project using MVC architecture and implement CRUD operations. I also learned how to validate incoming data and handle different types of errors.

Testing requests in Postman helped me understand how the client and server communicate with each other.
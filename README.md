# SafeHer – Women Safety Application

## Project Overview

SafeHer is a women safety web application designed to provide emergency assistance through SOS alerts, live location tracking, emergency video capture, and SMS notifications. The application aims to enhance user safety by enabling quick access to emergency features during critical situations.

## Features

* User Registration and Authentication
* SOS Alert System
* Live Location Tracking using Google Maps
* Emergency SMS Notifications using Twilio API
* Emergency Video Capture
* AI-powered Safety Assistance using Gemini AI
* Responsive User Interface

## Tech Stack

### Frontend

* React.js
* Vite
* HTML5
* CSS3
* JavaScript

### Backend

* Spring Boot
* Java
* REST APIs

### Database

* MySQL

### External APIs

* Twilio API
* Google Maps API
* Gemini AI API

### Tools

* Git & GitHub
* VS Code
* Postman

## Project Architecture

React Frontend → REST APIs → Spring Boot Backend → MySQL Database

## Installation and Setup

### Clone Repository

```bash
git clone <repository-url>
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

## API Endpoints

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| POST   | /api/auth/register | User Registration   |
| POST   | /api/auth/login    | User Login          |
| POST   | /api/sos           | Send SOS Alert      |
| GET    | /api/location      | Fetch Live Location |

## Future Enhancements

* Push Notifications
* Voice Activation for SOS
* Emergency Contact Management
* Mobile Application Support

## Author

**Manisha Kumari**

LinkedIn: https://www.linkedin.com/in/manisha-kumari-0830822


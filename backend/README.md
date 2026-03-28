# Portfolio Backend - Contact Form API

A Node.js/Express backend API for handling contact form submissions with email functionality using Nodemailer and Gmail SMTP.

## Features

- POST `/api/contact` endpoint for form submissions
- Input validation (name, email, message)
- Email sending via Gmail SMTP
- CORS enabled for frontend integration
- Environment variable configuration

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Gmail account with App Password enabled

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
   - `EMAIL_USER`: Your Gmail address
   - `EMAIL_PASS`: Your Gmail App Password (not your regular password)

## Gmail App Password Setup

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate a new app password for "Mail"
5. Copy the 16-character password and use it in your `.env` file

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

## API Endpoints

### POST /api/contact

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to connect with you!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "errors": ["Name is required", "Please provide a valid email address"]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Failed to send message"
}
```

### GET /api/health

Health check endpoint.

**Response (200):**
```json
{
  "status": "Server is running"
}
```

## Frontend Integration

See the `FRONTEND_INTEGRATION.md` file for React integration examples.

## Project Structure

```
backend/
├── server.js          # Express server and API routes
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variable template
└── README.md          # This file
```

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Cross-Origin Resource Sharing middleware
- **nodemailer**: Email sending library
- **express-validator**: Input validation middleware
- **dotenv**: Environment variable loader
- **nodemon** (dev): Auto-restart server during development

## Security Notes

- Never commit your `.env` file to version control
- Use App Passwords instead of your regular Gmail password
- Consider rate limiting for production use
- Validate and sanitize all user inputs

# Chitkara Qualifier 1 – Backend API

This repository contains my submission for Chitkara University – Qualifier 1 (10 Feb 2026).
The project implements two REST APIs as specified in the problem statement, with focus on correctness, validation, and production-ready behavior.

---

## APIs Implemented

### 1. POST /bfhl

Handles different operations based on the request key.

Each request must contain exactly one of the following keys:

| Key       | Input Type        | Output                  |
| --------- | ----------------- | ----------------------- |
| fibonacci | Integer           | Fibonacci series        |
| prime     | Integer array     | Prime numbers           |
| lcm       | Integer array     | LCM value               |
| hcf       | Integer array     | HCF value               |
| AI        | String (question) | Single-word AI response |

All successful responses follow this structure:

```json
{
  "is_success": true,
  "official_email": "raman3914.beai23@chitkara.edu.in",
  "data": ...
}
```

Invalid requests return appropriate HTTP status codes with `is_success` set to false.

---

### 2. GET /health

Used to verify service availability.

Response format:

```json
{
  "is_success": true,
  "official_email": "raman3914.beai23@chitkara.edu.in"
}
```

---

## Tech Stack

* Node.js
* Express.js
* Google Gemini API
* @google/generative-ai SDK
* dotenv

The project is structured with clear separation of concerns:

* routes
* controllers
* services
* utilities
* middleware

---

## AI Integration

For the AI functionality, Google Gemini is integrated.

Instead of using raw REST calls, the official Google Gemini SDK (`@google/generative-ai`) is used.

### Reason for using SDK instead of REST

* The SDK internally uses REST but abstracts API versioning and model availability.
* Gemini REST endpoints change frequently; the SDK is more stable and less error-prone.
* This approach reduces integration issues and improves reliability.

### API Key Usage

* A paid Gemini API key was used during development.
* This avoids rate-limit issues and ensures consistent behavior during evaluation.
* All secrets are stored in a `.env` file and are not committed to the repository.

### AI Stability

The API is designed to never crash if the AI service is unavailable.
In such cases, the API gracefully returns:

```json
"data": "UNKNOWN"
```

This ensures robustness under hidden and edge-case tests.

---

## Validation and Error Handling

* Strict input validation ensures:

  * Exactly one key per request
  * Correct input types
* Proper HTTP status codes are returned:

  * 400 for malformed requests
  * 422 for invalid inputs
* Centralized error handling prevents server crashes.

---

## Deployment

The API is deployed on Render and is publicly accessible.

* Environment variables are configured via the Render dashboard.
* The service dynamically binds to the port provided by the platform.

---

## Testing

All endpoints were tested using:

* Postman
* curl

Both valid and invalid inputs were tested to verify:

* Correct responses
* Proper error handling
* Stability under edge cases

---

## Repository Notes

* The repository is public as required.
* It contains the full source code.
* No sensitive credentials are committed.

---

## Final Notes

The focus of this submission was not only implementing the required logic, but also ensuring clean structure, defensive programming, and stable behavior.
The implementation aligns with the evaluation criteria mentioned in the problem statement.


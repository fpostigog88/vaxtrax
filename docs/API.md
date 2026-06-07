# API Reference

Base URL: `http://localhost:3001/api`

## Pets

### List all pets

```
GET /pets
```

Response: `200 OK`
```json
[
  {
    "id": 1,
    "name": "Buddy",
    "species": "dog",
    "breed": "Golden Retriever",
    "birthdate": "2020-01-15",
    "photo_url": "/uploads/1234567890.jpg",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get a single pet

```
GET /pets/:id
```

### Create a pet

```
POST /pets
Content-Type: multipart/form-data
```

Fields:
- `name` (required) - Pet name
- `species` (required) - dog, cat, rabbit, bird, other
- `breed` - Breed name
- `birthdate` - ISO date (YYYY-MM-DD)
- `photo` - Image file (optional)

### Delete a pet

```
DELETE /pets/:id
```

Response: `204 No Content`

## Vaccines

### List vaccines

```
GET /vaccines
GET /vaccines?petId=1
```

### Create a vaccine

```
POST /vaccines
Content-Type: multipart/form-data
```

Fields:
- `petId` (required) - Pet ID
- `name` (required) - Vaccine name
- `dateGiven` (required) - Date administered (YYYY-MM-DD)
- `nextDue` - Next due date (YYYY-MM-DD)
- `lotNumber` - Lot/batch number
- `vetName` - Veterinarian name
- `notes` - Additional notes
- `image` - Document photo (optional)
- `ocrConfidence` - OCR confidence score (optional)

### Delete a vaccine

```
DELETE /vaccines/:id
```

## OCR

### Scan an image

```
POST /ocr
Content-Type: multipart/form-data
```

Fields:
- `image` (required) - Image file to scan

Response: `200 OK`
```json
{
  "text": "RABIES VACCINE...",
  "confidence": 87,
  "vaccineName": "Rabies",
  "dateGiven": "2024-01-15",
  "nextDue": "2025-01-15",
  "lotNumber": "ABC123",
  "vetName": "Dr. Smith"
}
```

## Calendar

### Export calendar

```
GET /calendar/export
GET /calendar/export?petId=1
```

Response: `.ics` file download

## Settings

### Get settings

```
GET /settings
```

Response: `200 OK`
```json
{
  "emailEnabled": true,
  "smsEnabled": false,
  "pushEnabled": true,
  "daysBefore": [7, 1],
  "email": "user@example.com",
  "phone": "+123****7890",
  "smtpHost": "smtp.gmail.com",
  "smtpPort": 587,
  "smtpUser": "user@gmail.com",
  "smtpFrom": "vaxtrax@localhost",
  "twilioFrom": "+123****9012"
}
```

### Update settings

```
PUT /settings
Content-Type: application/json
```

Body: Same fields as GET response. All fields optional.

Note: Sensitive fields (smtpPass, twilioToken, twilioSid) are write-only. They are not returned in GET responses.

## Push Notifications

### Subscribe to push

```
POST /push/subscribe
Content-Type: application/json
```

Body:
```json
{
  "endpoint": "https://fcm.googleapis.com/fcm/send/...",
  "keys": {
    "p256dh": "...",
    "auth": "..."
  }
}
```

## Health Check

```
GET /health
```

Response: `200 OK`
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

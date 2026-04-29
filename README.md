# ConceptClarity Node Backend

This backend provides REST APIs for the ConceptClarity frontend.

## Install

```
cd node-backend
npm install
```

## Run

```
npm start
```

## Endpoints

- GET /api/health
- GET /api/terms
- GET /api/terms/:name
- POST /api/auth/signup  (body {username,email,password})
- POST /api/auth/login   (body {username,password})
- POST /api/contact      (body {name,email,subject,message})

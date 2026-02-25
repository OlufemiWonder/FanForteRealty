# FanForte Realty API Documentation

## Base URL

`/api/v1`

## Authentication

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| POST   | `/auth/login`    | User login        |
| POST   | `/auth/register` | User registration |
| POST   | `/auth/logout`   | User logout       |

## Properties

| Method | Endpoint             | Description                 |
| ------ | -------------------- | --------------------------- |
| GET    | `/properties`        | List all properties         |
| GET    | `/properties/{slug}` | Get property details        |
| POST   | `/properties`        | Create new property (Admin) |
| PUT    | `/properties/{id}`   | Update property (Admin)     |
| DELETE | `/properties/{id}`   | Delete property (Admin)     |

## Inquiries

| Method | Endpoint     | Description            |
| ------ | ------------ | ---------------------- |
| POST   | `/inquiries` | Submit an inquiry      |
| GET    | `/inquiries` | List inquiries (Admin) |

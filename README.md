# Store API 🛒

A production-ready E-commerce Backend API built with Node.js and MongoDB. This project demonstrates advanced database querying capabilities, including dynamic filtering, multi-column sorting, and scalable pagination.

## 🚀 Live Demo
[Insert your Render/Deployment Link Here]

## 🛠 Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Atlas)
- **ODM:** Mongoose
- **Testing:** Postman

## ✨ Key Features
- **Dynamic Search:** Integrated MongoDB Regular Expressions (Regex) for flexible, case-insensitive name-based searches.
- **Advanced Filtering:** Filter products dynamically by category, company, or "featured" status.
- **Numeric Filters:** Implemented complex comparison logic for price and rating queries (e.g., `price > 100`, `rating >= 4.5`).
- **Scalable Pagination:** Optimized data retrieval using `.skip()` and `.limit()` to ensure fast response times regardless of collection size.
- **Custom Sorting:** Users can sort products by multiple fields (name, price, date) in both ascending and descending order.
- **Field Selection:** Optimized network bandwidth by allowing users to request only specific data fields (Projecting).

## 🚦 API Endpoints

### Products
- `GET /api/v1/products` - Get all products (supports all query params)
- `GET /api/v1/products/static` - Testing endpoint for hardcoded queries

### Query Parameters Example
`GET /api/v1/products?name=chair&sort=-price&numericFilters=price>50&fields=name,price&page=2`

## 💻 Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/DasWealth-Okikiola/Store-API.git](https://github.com/DasWealth-Okikiola/Store-API.git)
   cd Store-API

# LostDesk

LostDesk is a campus lost and found web application that allows students to publish, search, update and delete notices about lost or found items.

## Team

- Bakdaulet Begaliev — GitHub: bakdauletbegaliev
- Dias Sabit — GitHub: diassabit1

## Technologies

- Node.js v24.23.0
- Express 5
- JavaScript (ES Modules)
- HTML and CSS
- Fetch API

## Installation and Running

Clone the repository:

```bash
git clone https://github.com/bakdauletbegaliev/lostdesk.git
cd lostdesk/server
npm ci
```

Start the development server:

```bash
npm run dev
```

Start the server without watch mode:

```bash
npm start
```

On Windows, `npm.cmd` can be used instead of `npm`.

Open http://localhost:3000 in your browser.

The default port is 3000. It can be changed using the PORT environment variable.

## API Endpoints

Base URL: http://localhost:3000/api/items

| Method | Endpoint | Description | Request body | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| GET | /api/items | Get all items or search by title or location | None | 200 | 400, 500 |
| GET | /api/items/:id | Get an item by ID | None | 200 | 400, 404, 500 |
| POST | /api/items | Create a new item | Item fields | 201 | 400, 500 |
| PUT | /api/items/:id | Update an existing item | Item fields | 200 | 400, 404, 500 |
| DELETE | /api/items/:id | Delete an item | None | 204 | 400, 404, 500 |

The GET /api/items endpoint supports the optional search query parameter.

Example: `/api/items?search=library`

Search is case-insensitive.

## Request Body

POST and PUT requests require the following JSON fields:

```json
{
  "title": "Blue notebook",
  "place": "Library",
  "type": "lost",
  "contact": "@student1"
}
```

All four fields must be non-empty strings. The type must be either "lost" or "found". Item IDs are generated automatically by the server.

## Example Request

Create a notice using curl:

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"title":"Blue notebook","place":"Library","type":"lost","contact":"@student1"}'
```

Example response for the first item on a fresh server (201 Created):

```json
{
  "id": 1,
  "title": "Blue notebook",
  "place": "Library",
  "type": "lost",
  "contact": "@student1"
}
```

Example error response (404 Not Found):

```json
{
  "message": "Item not found"
}
```

## Project Structure

```text
lostdesk/
├── client/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
└── .gitignore
```

- client/ — frontend interface and API requests.
- server/ — Express backend and its dependencies.
- src/ — backend source code.
- controllers/ — request handling and CRUD operations.
- middleware/ — request logging, input validation and error handling.
- models/ — in-memory data storage and data operations.
- routes/ — API endpoint definitions.
- app.js — Express application configuration.
- server.js — server startup and port configuration.

## Data Storage

Items are stored in an in-memory array. No external database is required. All stored items are cleared when the server restarts.

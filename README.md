# Ticket Management Dashboard UI

This is a code bundle for Ticket Management Dashboard UI. The original project is available at https://www.figma.com/design/Faq7uf4zFZa8FvVUP6a0fK/Ticket-Management-Dashboard-UI.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

    ## Run with Docker

    1. Build and start the app:
      - `docker compose up --build`

    2. Open in browser:
      - `http://localhost:8080`

    3. Stop containers:
      - `docker compose down`

    ## Manual Docker commands

    - Build image: `docker build -t ticket-dashboard-ui .`
    - Run container: `docker run --rm -p 8080:80 ticket-dashboard-ui`

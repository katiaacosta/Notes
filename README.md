# Full Stack Note Taking Application

This project is a full stack web application that allows users to create, edit, delete, and manage notes with tags. The application is divided into two main parts: the frontend and the backend.

## Technologies

- **Frontend**: Angular (v17.3.11)
    - Angular Material  (v17.3.11)  
- **Backend**: Spring Boot
    - JPA
    - Mapstruct 
- **Database**: MySQL (V8)
    
## Requirements

- Node.js (v18.17 or higher)
- npm (v9.6 or higher)
- Java (v23 or higher)
- Maven (v3.9.9 or higher)
- MySQL (v8.0.32 or higher)

## Optional

- For Docker setup: Docker (v20.10 or higher)

## Setup

### Backend

1. Navigate to the `backend` directory:
    ```sh
    cd backend
    ```

2. Build the backend application using Maven:
    ```sh
    ./mvnw clean install
    ```

3. Run the backend application:
    ```sh
     ./mvnw spring-boot:run
    ```

### Frontend

1. Navigate to the `frontend` directory:
    ```sh
    cd frontend
    ```

2. Install the dependencies:
    ```sh
    npm install
    ```

3. Run the frontend application:
    ```sh
    npm run start
    ```

## Running the Application
1. Install and setup database, with this credentials:
    - database: acosta_database
    - user: my_user
    - password: password    
2. Ensure that the backend and frontend applications are running.
3. The frontend aplication will open automatically `http://localhost:4200/`.


## Start with Script

You can also start the entire application (both backend and frontend) with a single script command:

This start.sh script ensures that all necessary components are correctly installed and configured before starting the backend and frontend services, making it easier to set up the development environment:

#### WorkFlow:

- Check and Install/Update Dependencies:
    - Checks if mvn, npm, node, and mysql are installed.
    - If not installed, it installs them.
    - If installed but not the required version, it updates them.
    - Database Setup:

- Checks if the acosta_database database is set up.
    - If not, it sets up the database, creates a user, and grants privileges.

- Start Services:
    - Starts the backend and waits for it to initialize.
    - Starts the frontend.

#### Steps:

1. Navigate to the root directory of the project.
2. Run the script to start:
    ```sh
    ./start.sh
    ```
3. Run the script to stop:
    ```sh
    ./stop.sh
    ```


## Docker

You can also use Docker to run the application, if you have Docker installed on your system.

#### Steps:

1. Make sure that Docker is running.
2. Navigate to the root directory of the project.
3. Build and start the containers:
    ```sh
    docker-compose up --build
    ```
4. To stop the containers:
    ```sh
    docker-compose down
    ```

## Start Docker with Script

You can also start the entire application with a single script command using Docker:

This start-docker.sh script ensures that Docker and Docker Compose are correctly installed and running before starting the services defined in the docker-compose.yml file, making it easier to set up

#### Workflow:

- Check and Install Docker:
    - Checks if Docker is installed.
    - Provides installation instructions if Docker is not installed.

- Start Docker Service:
    - Starts the Docker service based on the operating system.

- Check and Install Docker Compose:
    - Checks if Docker Compose is installed.
    - Provides installation instructions if Docker Compose is not installed.

- Verify Docker Compose File:
    - Checks for the existence of the docker-compose.yml file.

- Run Docker Compose:
    - Starts the services defined in the docker-compose.yml file.

- Open Browser:
    - Opens http://localhost:4200 in the default web browser.

#### Steps:

1. Make sure that Docker is running.
2. Navigate to the root directory of the project.
3. Run the script:
    ```sh
    ./start-docker.sh
    ```
4. To stop the script:
    ```sh
    ./stop-docker.sh
    ```




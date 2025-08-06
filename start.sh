#!/bin/bash

#-------FUNCTIONS-------

# Check if a command exists
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

# Check the version of a command
check_version() {
  local version=$("$1" --version | grep -oE '[0-9]+\.[0-9]+\.[0-9]+' | head -n 1)
  local required_version=$2
  if [ "$(printf '%s\n' "$required_version" "$version" | sort -V | head -n1)" = "$required_version" ]; then
    return 0
  else
    return 1
  fi
}

# Install MySQL
install_mysql() {
  echo "Installing MySQL version 8.0.41..."
  case "$OSTYPE" in
    linux*)
      if command_exists apt-get; then
        sudo apt-get update
        sudo apt-get install -y mysql-server-8.0
        sudo service mysql start
      else
        echo "Unsupported Linux distribution. Please install MySQL manually."
        exit 1
      fi
      ;;
    darwin*)
      if command_exists brew; then
        brew update
        brew install mysql@8.0.41
        brew services start mysql
      else
        echo "Homebrew is not installed. Please install Homebrew and try again."
        exit 1
      fi
      ;;
    cygwin*|msys*|win32*)
      if command_exists choco; then
        choco install mysql --version=8.0.41
        net start mysql
      else
        echo "Chocolatey is not installed. Please install Chocolatey and try again."
        exit 1
      fi
      ;;
    *)
      echo "Unsupported OS. Please install MySQL manually."
      exit 1
      ;;
  esac
}

# Update MySQL
update_mysql() {
  echo "Updating MySQL to version 8.0.41..."
  install_mysql
}

# Install Maven
install_maven() {
  echo "Installing Maven version 3.9.9..."
  case "$OSTYPE" in
    linux*)
      if command_exists apt-get; then
        sudo apt-get update
        sudo apt-get install -y maven
      else
        echo "Unsupported Linux distribution. Please install Maven manually."
        exit 1
      fi
      ;;
    darwin*)
      if command_exists brew; then
        brew update
        brew install maven
      else
        echo "Homebrew is not installed. Please install Homebrew and try again."
        exit 1
      fi
      ;;
    cygwin*|msys*|win32*)
      if command_exists choco; then
        choco install maven --version=3.9.9
      else
        echo "Chocolatey is not installed. Please install Chocolatey and try again."
        exit 1
      fi
      ;;
    *)
      echo "Unsupported OS. Please install Maven manually."
      exit 1
      ;;
  esac
}

# Update Maven
update_maven() {
  echo "Updating Maven to version 3.9.9..."
  install_maven
}

# Install Node.js and npm
install_node_npm() {
  echo "Installing Node.js version 20.12.0 and npm version 9.6.4..."
  case "$OSTYPE" in
    linux*|darwin*)
      if command_exists brew; then
        brew install node@20.12.0
      elif command_exists apt-get; then
        sudo apt-get update
        sudo apt-get install -y nodejs npm
      else
        echo "Unsupported Linux distribution. Please install Node.js and npm manually."
        exit 1
      fi
      ;;
    cygwin*|msys*|win32*)
      if command_exists choco; then
        choco install nodejs --version=20.12.0
      else
        echo "Chocolatey is not installed. Please install Chocolatey and try again."
        exit 1
      fi
      ;;
    *)
      echo "Unsupported OS. Please install Node.js and npm manually."
      exit 1
      ;;
  esac
}

# Update Node.js and npm
update_node_npm() {
  echo "Updating Node.js to version 20.12.0 and npm to version 9.6.4..."
  install_node_npm
}

# Check if the database is set up
is_database_set_up() {
  RESULT=$(mysql -u root -p -e "SHOW DATABASES LIKE 'acosta_database';" | grep "acosta_database")
  if [ "$RESULT" == "acosta_database" ]; then
    return 0
  else
    return 1
  fi
}

# Install and set up the database
setup_database() {
  echo "Setting up the database..."
  mysql -u root -p <<EOF
CREATE DATABASE IF NOT EXISTS acosta_database;
USE acosta_database;
CREATE USER IF NOT EXISTS 'my_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON acosta_database.* TO 'my_user'@'localhost' WITH GRANT OPTION;
FLUSH PRIVILEGES;
EOF
}

# Start backend
start_backend() {
  echo "Starting backend..."
  cd backend
  ./mvnw spring-boot:run &
  BACKEND_PID=$!
  cd ..
}

# Start frontend
start_frontend() {
  echo "Starting frontend..."
  cd frontend
  if [ ! -d "node_modules" ] || [ ! -d "node_modules/.bin" ]; then
    npm install
    if [ $? -ne 0 ]; then
      echo "npm install failed. Frontend not started."
      FRONTEND_PID=0
      cd ..
      return
    fi
  fi
  npm run start &
  FRONTEND_PID=$!
  cd ..
}

# Wait for the backend to start
wait_for_backend() {
  echo "Waiting for backend to start..."
  sleep 30
}

#-------MAIN SCRIPT-------

# Check if required commands are available and install or update if necessary
if ! command_exists mvn; then
  install_maven
elif ! check_version mvn "3.9.9"; then
  update_maven
fi

if ! command_exists npm || ! command_exists node; then
  install_node_npm
elif ! check_version npm "9.6.4" || ! check_version node "20.12.0"; then
  update_node_npm
fi

if ! command_exists mysql; then
  install_mysql
elif ! check_version mysql "8.0.41"; then
  update_mysql
fi

# Check if the database is set up, if not, set it up
if ! is_database_set_up; then
  setup_database
fi

# Start backend and frontend
start_backend
wait_for_backend

if ps -p $BACKEND_PID > /dev/null; then
  echo "Backend started successfully."
  start_frontend

  if [ $FRONTEND_PID -ne 0 ] && ps -p $FRONTEND_PID > /dev/null; then
    echo "Frontend started successfully."
  else
    echo "Frontend failed to start."
  fi
else
  echo "Backend failed to start."
fi
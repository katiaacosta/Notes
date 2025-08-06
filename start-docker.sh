#!/bin/bash

# Check if a command exists
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

# Check if Docker is installed
if ! command_exists docker; then
  echo "Error: Docker is not installed. Please install Docker to run this project."
  case "$OSTYPE" in
    linux*)
      echo "You can install Docker by running 'sudo apt-get install docker' or 'sudo yum install docker'"
      ;;
    darwin*)
      echo "You can install Docker using Homebrew by running 'brew install docker'"
      ;;
    cygwin*|msys*|win32*)
      echo "Please install Docker Desktop from https://www.docker.com/products/docker-desktop"
      ;;
    *)
      echo "Unsupported operating system. Please install Docker manually."
      ;;
  esac
  exit 1
fi

# Start Docker service if necessary
echo "Starting Docker service..."
case "$OSTYPE" in
  linux*)
    sudo systemctl start docker
    ;;
  darwin*)
    brew services start docker
    ;;
  cygwin*|msys*|win32*)
    echo "Please ensure Docker Desktop is running."
    ;;
  *)
    echo "Unsupported operating system. Please start Docker manually."
    ;;
esac

# Check if Docker Compose is installed
if ! command_exists docker-compose; then
  echo "Error: Docker Compose is not installed. Please install Docker Compose to run this project."
  case "$OSTYPE" in
    linux*)
      echo "You can install Docker Compose by running 'sudo apt-get install docker-compose' or 'sudo yum install docker-compose'"
      ;;
    darwin*)
      echo "You can install Docker Compose using Homebrew by running 'brew install docker-compose'"
      ;;
    cygwin*|msys*|win32*)
      echo "Please install Docker Desktop, which includes Docker Compose, from https://www.docker.com/products/docker-desktop"
      ;;
    *)
      echo "Unsupported operating system. Please install Docker Compose manually."
      ;;
  esac
  exit 1
fi

# Check if Docker Compose file exists in the project directory
if [ ! -f "docker-compose.yml" ]; then
  echo "Error: Docker Compose file not found in the project directory."
  exit 1
fi

# Run Docker Compose
echo "Running Docker Compose on the project..."
docker-compose up -d

# Open localhost:4200 in the default browser
echo "Opening localhost:4200 in the default browser..."
case "$OSTYPE" in
  linux*)
    xdg-open http://localhost:4200
    ;;
  darwin*)
    open http://localhost:4200
    ;;
  cygwin*|msys*|win32*)
    start http://localhost:4200
    ;;
  *)
    echo "Unsupported operating system. Please open http://localhost:4200 manually."
    ;;
esac
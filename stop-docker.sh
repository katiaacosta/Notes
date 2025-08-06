#!/bin/bash

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
  echo "Error: Docker Compose is not installed. Please install Docker Compose to run this project."
  case "$OSTYPE" in
    linux*)
      echo "You can install Docker Compose by running 'sudo apt-get install docker-compose' or 'sudo yum install docker-compose'"
      ;;
    darwin*)
      echo "You can install Docker Compose using Homebrew by running 'brew install docker-compose'"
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

# Stop Docker Compose
echo "Stopping Docker Compose on the project..."
docker-compose down
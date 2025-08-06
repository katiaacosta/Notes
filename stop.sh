#!/bin/bash

#-------FUNCTIONS-------
# Stop the backend
stop_backend() {
  echo "Stopping backend..."
  if [[ "$OSTYPE" == "linux-gnu"* || "$OSTYPE" == "darwin"* ]]; then
    BACKEND_PID=$(ps aux | grep './mvnw spring-boot:run' | grep -v grep | awk '{print $2}')
    if [ -n "$BACKEND_PID" ]; then
      kill -9 $BACKEND_PID
      echo "Backend stopped."
    else
      echo "Backend is not running."
    fi
  elif [[ "$OSTYPE" == "cygwin" || "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    BACKEND_PID=$(tasklist //FI "IMAGENAME eq java.exe" //FI "WINDOWTITLE eq mvnw spring-boot:run" //FO "CSV" | findstr /I "java.exe" | awk -F',' '{print $2}' | tr -d '"')
    if [ -n "$BACKEND_PID" ]; then
      taskkill //PID $BACKEND_PID //F
      echo "Backend stopped."
    else
      echo "Backend is not running."
    fi
  else
    echo "Unsupported OS."
  fi
}

# Stop the frontend
stop_frontend() {
  echo "Stopping frontend..."
  if [[ "$OSTYPE" == "linux-gnu"* || "$OSTYPE" == "darwin"* ]]; then
    FRONTEND_PID=$(ps aux | grep 'npm run start' | grep -v grep | awk '{print $2}')
    if [ -n "$FRONTEND_PID" ]; then
      kill -9 $FRONTEND_PID
      echo "Frontend stopped."
    else
      echo "Frontend is not running."
    fi
  elif [[ "$OSTYPE" == "cygwin" || "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    FRONTEND_PID=$(tasklist //FI "IMAGENAME eq node.exe" //FI "WINDOWTITLE eq npm run start" //FO "CSV" | findstr /I "node.exe" | awk -F',' '{print $2}' | tr -d '"')
    if [ -n "$FRONTEND_PID" ]; then
      taskkill //PID $FRONTEND_PID //F
      echo "Frontend stopped."
    else
      echo "Frontend is not running."
    fi
  else
    echo "Unsupported OS."
  fi
}

#-------MAIN SCRIPT-------
stop_backend
stop_frontend
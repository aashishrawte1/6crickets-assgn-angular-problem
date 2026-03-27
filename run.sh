#!/bin/bash

# Exit on error
set -e

echo "Starting backend..."

# Start backend in background
cd backend
npm install
npm start &
BACKEND_PID=$!

echo "Backend started with PID $BACKEND_PID"

cd ..

echo "Starting frontend..."

cd frontend
npm install
ng serve &
FRONTEND_PID=$!

echo "Frontend started with PID $FRONTEND_PID"

cd ..

# Handle shutdown properly
trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT

# Wait for both processes
wait $BACKEND_PID
wait $FRONTEND_PID
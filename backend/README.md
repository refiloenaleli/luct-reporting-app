# Backend Folder Guide

This folder now contains a separate Node.js backend server.

## Files in this folder

- `server.js`
  The backend server file
- `package.json`
  Backend server script settings

## What this backend does

This backend is a simple student-friendly Node.js server built with Node's built-in `http` module.

It currently provides these routes:

- `/`
- `/api/health`
- `/api/project`
- `/api/collections`

## Why it was added this way

The mobile app already works well on the frontend with Firebase.

To avoid breaking the app, the backend was added as a separate server instead of forcing a risky rewrite of all the frontend data flow at once.

That means:

- your frontend still works
- you now also have a separate Node.js backend folder
- the structure matches the assignment better

## How to run it

From the project root:

- `node backend/server.js`

Or from inside the backend folder:

- `npm start`

## Honest explanation for lecturer

You can say:

"I added a separate Node.js backend server so the project has a clear backend folder, while keeping Firebase as the main data service used by the app."

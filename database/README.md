# Database Folder Guide

This folder contains the Firebase database-related project files.

## What is in this folder

- `firebase-client-config.json`
  Shared Firebase project settings used by the frontend and backend
- `firestore.rules`
  Firestore security rules
- `firestore.indexes.json`
  Firestore index settings
- `storage.rules`
  Firebase Storage security rules

## Why these files are here

These files belong to the database side of the project more than the screen/UI side.

They do not control how the app looks.
They control:

- how the app connects to Firebase
- which users can read or write data
- how Firestore collections are protected

## Honest explanation

In this project, Firebase is the main database service.
That is why the database folder mostly contains Firebase setup and Firebase rules.

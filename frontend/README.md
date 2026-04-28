# Frontend Folder Guide

This project's frontend is the part the user sees and interacts with.

In this app, the frontend is mainly these existing files and folders:

- `App.js`
- `src/components/`
- `src/screens/`
- `src/navigation/`
- `src/styles/`
- `assets/`

## What frontend means here

Frontend is:

- the screens
- buttons
- forms
- navigation
- colors and layout
- anything the user taps or sees

## Main frontend files

- `src/screens/AuthScreen.js`
  Login and registration screen
- `src/screens/HomeScreen.js`
  Main home screen after login
- `src/screens/ToolsScreen.js`
  Shows the tools/sections available to the user
- `src/screens/RecordsScreen.js`
  Shows lists of saved records
- `src/screens/RecordFormScreen.js`
  Form for adding or editing records
- `src/screens/ProfileScreen.js`
  Shows user details
- `src/screens/MessagesScreen.js`
  Shows messages

## Reusable frontend parts

- `src/components/CustomButton.js`
- `src/components/InputField.js`
- `src/components/OptionField.js`
- `src/components/Card.js`
- `src/components/BrandHeader.js`

## Navigation

- `src/navigation/AppNavigator.js`

This controls how the user moves between screens.

## Styling

- `src/styles/theme.js`
- `src/styles/commonStyles.js`

These control the app look and spacing.

## Important note

The working frontend code still stays in its original folders so the app does not break.

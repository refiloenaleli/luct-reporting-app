# LIMKOKWINGApp Study Guide

## 1. What this app is

This is a React Native mobile app built with Expo for the BIMP2210 Mobile Device Programming assignment.

Its purpose is to support reporting and monitoring in the faculty for four roles:

- Student
- Lecturer
- PRL
- PL

The app uses:

- React Native for the mobile interface
- Expo to run and package the app
- Firebase Authentication for login and registration
- Firestore for saving reports, ratings, users, messages, and course assignments

## 1.1 Frontend and backend in this project

To make this easier to understand, the project now includes:

- `frontend/README.md`
- `backend/README.md`
- `database/README.md`

These are guide folders to help you see which parts belong to frontend and backend.

Important:

- the app code was not moved into those folders
- this was done on purpose so the project does not break

In this project:

- frontend means the screens, components, styles, and navigation
- backend means the separate Node.js server in `backend/`
- database means Firebase config, rules, and database setup in `database/`

## 2. How the assignment brief maps to this project

### Lecturer reporting form

The lecturer reporting form is defined in:

- `src/services/sectionDefinitions.js`
- `src/services/sectionDefinitions/sharedFields.js`
- `src/screens/RecordFormScreen.js`

The fields from the assignment brief are covered by `reportFields`:

- Faculty Name
- Class Name
- Week of Reporting
- Date of Lecture
- Course Name
- Course Code
- Lecturer Name
- Students Present
- Total Students
- Venue
- Time
- Topic
- Learning Outcomes
- Recommendations

### Required role modules

The role modules from the brief are implemented through `MODULE_DEFINITIONS`.

Student:

- Login/Register
- Monitoring
- Rating
- Attendance

Lecturer:

- Classes
- Reports
- Monitoring
- Rating
- Student Attendance

PRL:

- Courses
- Reports
- Monitoring
- Rating
- Classes

PL:

- Courses
- Reports
- Monitoring
- Classes
- Lectures
- Rating

### Extra credit features from the brief

These are already included:

- Search in each module
- Export/download Excel-style reports

## 2.1 Important honesty note

Two parts of the brief still need an honest explanation:

- The project now includes a separate Node.js backend server in `backend/`, but the mobile app still uses Firebase directly for its main live data flow.
- The `Messages` feature uses a Firestore collection called `cloudMessages`.
  It is not true Firebase Cloud Messaging push notification setup.

If your lecturer asks, the safest explanation is:

"I added a separate Node.js backend server folder, and I still use Firebase as the main data service for the app. I also implemented in-app messages stored in Firestore rather than full push notification delivery."

## 3. Which files are handwritten and which are tool-generated

### Your real assignment code

These are the files that matter most for marking:

- `App.js`
- `backend/server.js`
- `database/*`
- `src/navigation/AppNavigator.js`
- `src/hooks/useAuth.js`
- `src/screens/*`
- `src/components/*`
- `src/services/*`
- `src/styles/*`

### Configuration files

These support the app but are not the main assignment logic:

- `package.json`
- `package-lock.json`
- `app.json`
- `babel.config.js`
- `metro.config.js`
- `firebase.json`
- `.firebaserc`
- `eas.json`
- `.gitignore`

## 3.1 How the setup files got into the project and what each one does

These files are normal in a React Native + Expo + Firebase project.

Most of them were created automatically when the project was started, when packages were installed, or when Firebase/Expo tools were set up.

### `package.json`

How it appears:

- created when the project is initialized with npm or Expo
- updated when you install packages like React Native, Firebase, or navigation

What it does:

- stores the project name
- stores the scripts like `npm start`
- stores the dependencies your app needs

Simple way to explain it:

"This is the file that lists what my project uses and how to run it."

### `package-lock.json`

How it appears:

- created automatically by npm when packages are installed

What it does:

- records the exact package versions installed
- helps make sure the project installs the same way on another computer

Simple way to explain it:

"This file is automatically created by npm to lock the exact versions of installed packages."

### `app.json`

How it appears:

- created by Expo when the app project is created
- updated when app settings are changed

What it does:

- stores Expo app settings
- stores app name, icon, splash screen, scheme, platform settings, and update settings

Simple way to explain it:

"This is the main Expo app settings file."

### `babel.config.js`

How it appears:

- created by Expo when the project starts
- sometimes updated when extra libraries need Babel plugins

What it does:

- tells Babel how to translate the app code so React Native can run it
- includes the Reanimated plugin used by some React Native libraries

Simple way to explain it:

"This is a setup file that helps the project compile correctly."

### `metro.config.js`

How it appears:

- created when Metro bundler settings are customized
- sometimes added when the developer needs custom bundling behavior

What it does:

- controls the Metro bundler
- Metro is the tool that bundles the React Native app files together when the app runs

Simple way to explain it:

"This file controls how React Native bundles the app code."

### `firebase.json`

How it appears:

- created when Firebase is initialized for the project using Firebase tools

What it does:

- tells Firebase which local project files are used for hosting or rules
- connects Firebase settings to files inside the `database/` folder

Simple way to explain it:

"This file connects my local project to Firebase configuration."

### `database/firestore.indexes.json`

How it appears:

- created by Firebase setup tools
- may stay small if no custom indexes are added yet

What it does:

- stores Firestore index definitions
- indexes help Firestore run some queries properly and faster

Simple way to explain it:

"This file is for Firestore database indexes."

### `.firebaserc`

How it appears:

- created when Firebase is linked to a specific Firebase project

What it does:

- stores the Firebase project alias or project id
- helps Firebase CLI know which online project belongs to this app

Simple way to explain it:

"This file tells Firebase tools which Firebase project I am working with."

### `eas.json`

How it appears:

- created when Expo EAS build/update features are set up

What it does:

- stores build and deployment settings for Expo Application Services

Simple way to explain it:

"This file is for Expo build and deployment settings."

### `.gitignore`

How it appears:

- usually created when the project starts
- can be edited later by the developer

What it does:

- tells git which files and folders should not be committed
- examples: `node_modules`, build folders, logs, temp files

Simple way to explain it:

"This file tells Git what not to upload."

## 3.2 Which of those files are written by you and which are mostly tool files

Mostly tool/setup files:

- `package-lock.json`
- `app.json`
- `babel.config.js`
- `metro.config.js`
- `firebase.json`
- `.firebaserc`
- `eas.json`
- `.gitignore`

Partly your file, partly tool-managed:

- `package.json`

Why:

- the tools create it first
- but when you install libraries, add scripts, or adjust project details, it becomes part of your project setup work too

## 3.3 Are these files suspicious in student work?

No. These files are normal.

They do not make the app look copied.

They are expected in projects built with:

- Expo
- React Native
- npm
- Firebase
- Git

What matters more for marking is whether you understand:

- what your app does
- what your main code files do
- which files are setup files and which files are actual assignment logic

### Auto-generated or install-generated folders

These are not your main written code:

- `node_modules/`
  This is created when packages are installed.
- `.expo/`
  This is created by Expo locally.
- `dist/`
  This is usually a build/export output folder.

These should normally not be committed for your assignment source submission.

### Assets folder

- `assets/`
  Images and app icons used by the app.

This is part of the project, but not where the main logic lives.

## 4. Are those imports necessary?

Yes, if they are used in the file, they must be imported.

### React and React Native imports

Examples:

- `useMemo`
- `useEffect`
- `useState`
- `Alert`
- `KeyboardAvoidingView`
- `Platform`
- `Pressable`
- `ActivityIndicator`
- `StyleSheet`
- `Text`
- `View`

These are built-in React or React Native tools. They are not suspicious by themselves.

If you use them without importing them, the app will break.

### Navigation imports

Examples:

- `NavigationContainer`
- `createBottomTabNavigator`
- `createNativeStackNavigator`

These are needed because your app has tabs and screen navigation.

Without them, users would not be able to move between:

- Home
- Workspace
- Messages
- Profile
- Form pages

### Your own local imports

Examples:

- `CustomButton`
- `InputField`
- `OptionField`
- `RecordsScreen`
- `useAuth`
- `exportModuleEntries`
- `canCreateEntry`
- `filterEntriesForContext`

These are functions and components you wrote in other files.

They are necessary if that screen uses them.

## 5. Why the components folder exists

The components folder is normal and useful.

### `src/components/CustomButton.js`

Reusable button used across screens.

Why it exists:

- avoids rewriting the same button code
- keeps the app style consistent
- supports loading, danger, and secondary button styles

### `src/components/InputField.js`

Reusable text input field.

Why it exists:

- used for login, registration, search, and forms
- keeps labels and errors consistent

### `src/components/OptionField.js`

Reusable selectable option buttons.

Why it exists:

- used for role choice and select-type fields

### `src/components/Card.js`

Reusable box container.

Why it exists:

- keeps layout neat and consistent

### `src/components/BrandHeader.js`

Reusable app header with the LIMKOKWING branding.

Why it exists:

- avoids repeating the same logo and header code in every screen

Conclusion:

These component files are normal student-level reuse, not a red flag.

## 6. What each main folder is for

### `src/screens/`

This is where the app pages live.

- `AuthScreen.js`
  Login and register page
- `HomeScreen.js`
  Dashboard after login
- `ToolsScreen.js`
  Shows the available tools for the current role
- `RecordsScreen.js`
  Generic list screen used to show records in each section
- `RecordFormScreen.js`
  Generic form screen used to create or edit records
- `MessagesScreen.js`
  Uses the generic module list screen to show messages
- `ProfileScreen.js`
  Shows current user details and sign out

### `src/navigation/`

- `AppNavigator.js`
  Controls how users move between screens and tabs

### `src/hooks/`

- `useAuth.js`
  Stores login state globally and shares it across the app

### `src/services/`

Business logic and Firebase logic.

- `firebase.js`
  Connects the frontend app to Firebase
- `authService.js`
  Login, register, logout, auth listener
- `userService.js`
  Creates and fetches user profiles in Firestore
- `recordsService.js`
  Generic record operations like create, update, delete, subscribe, search, validation
- `sectionDefinitions.js`
  Defines what each role can see and do
- `exportService.js`
  Generates Excel-style export files

### `backend/`

This is the separate Node.js backend server folder.

- `server.js`
  Runs the backend server
- `package.json`
  Backend script settings

### `database/`

This folder contains the database side files.

- `firebase-client-config.json`
  Shared Firebase project config
- `database/firestore.rules`
  Firestore rules
- `database/firestore.indexes.json`
  Firestore indexes
- `database/storage.rules`
  Storage rules

### `src/styles/`

- `theme.js`
  Colors, spacing, theme setup
- `commonStyles.js`
  Shared screen and text styles

## 7. How the app works from start to finish

### Step 1. App starts

`App.js` wraps everything with:

- `SafeAreaProvider`
- `AuthProvider`
- `AppNavigator`

### Step 2. Authentication state is checked

`useAuth.js` listens to Firebase auth.

If the user is logged in:

- it loads the user profile from Firestore
- it stores the role and user details in context

If the user is not logged in:

- it shows the auth screen

### Step 3. Navigation is chosen

`AppNavigator.js` decides:

- if logged out: show `AuthScreen`
- if logged in: show tabs and record screens

### Step 4. Role-based modules appear

`sectionDefinitions.js` decides which sections belong to:

- student
- lecturer
- PRL
- PL

### Step 5. Data is loaded from Firestore

`recordsService.js` subscribes to collections like:

- `users`
- `reports`
- `ratings`
- `courseAssignments`
- `cloudMessages`

### Step 6. Forms save data

`RecordFormScreen.js` uses:

- `createModuleEntry`
- `updateModuleEntry`
- `validateModuleData`

### Step 7. Lists show data

`RecordsScreen.js`:

- loads entries
- filters based on role
- supports search
- supports edit/delete if allowed
- supports export

## 8. How Firebase works in this project

### `src/services/firebase.js`

This file does three things:

1. Initializes the Firebase app
2. Initializes Firebase Authentication
3. Creates the Firestore database connection

It exports:

- `auth`
- `db`

These are used in the rest of the app.

### Authentication

Used in:

- `authService.js`
- `useAuth.js`

Purpose:

- register users
- sign users in
- sign users out
- keep track of whether a user is logged in

### Firestore

Used in:

- `userService.js`
- `recordsService.js`

Purpose:

- save user profiles
- save lecturer reports
- save course assignments
- save ratings
- save cloud messages

### What is not used here

The current code does not fully set up:

- Firebase Cloud Messaging push notifications
- Firebase Storage upload UI, even though storage rules exist
- full mobile-app-to-custom-backend API routing for every app feature

## 9. What the Firebase rules do

### Firestore rules file

File:

- `database/firestore.rules`

Key idea:

- users must be signed in
- actions depend on role

Main rule logic:

- `users`
  Users can read/create/update only their own profile
- `courseAssignments`
  Everyone signed in can read, but only `pl` can create/update/delete
- `reports`
  Lecturers create their own reports
  Lecturers can update/delete only their own reports
  PRL can update reports to add review feedback
- `ratings`
  Students create and edit only their own ratings
- `cloudMessages`
  PRL and PL can create/update/delete their own messages

### Storage rules file

File:

- `database/storage.rules`

Purpose:

- only signed-in users can access profile photo storage
- users can only write inside their own `profilePhotos/{userId}` path

## 10. Which parts are slightly advanced for the assignment

Based on the assignment brief, these parts are a little above the minimum:

- the generic section system in `sectionDefinitions.js` and `recordsService.js`
- the reusable screens `RecordsScreen.js` and `RecordFormScreen.js`
- role-based filtering done in a central config
- export to Excel-style file
- message module

Based on the brief, these parts are still different from the stated stack:

- the mobile app still relies mainly on Firebase direct access on the frontend side
- no true Cloud Messaging push implementation

These are not wrong, but they are more structured than a very basic student app.

### Is it too advanced?

Not necessarily.

It is still explainable if you say:

- you wanted to avoid repeating the same code for every role
- many modules have the same pattern: list, search, add, edit, delete
- so you reused one screen and changed behavior using configuration

That is a valid software engineering explanation.

## 11. What is definitely not suspicious

- using reusable components
- using navigation
- using Firebase auth and Firestore
- using a shared auth hook/context
- using one generic list screen for repeated modules
- using one generic form screen for repeated modules

These are all reasonable for a student app if you can explain them.

## 12. What you should be ready to explain to your lecturer

### Why `useAuth.js` exists

So every screen can know:

- who is logged in
- what role they have
- whether the app is still loading auth state

Without passing user data through props everywhere.

### Why `recordsService.js` exists

Because many modules do the same database actions:

- create
- update
- delete
- subscribe
- validate
- search

So this file avoids repeated code.

### Why `sectionDefinitions.js` exists

Because each role has different modules, labels, permissions, and fields.

This file is the central definition of:

- what each module is called
- what collection it uses
- who can see it
- who can create/edit/delete
- how it is displayed

### Why `babel.config.js` exists

This file is framework setup, not assignment business logic.

It tells Expo/Babel how to compile the React Native app.

This line:

`plugins: ['react-native-reanimated/plugin']`

is needed because the app uses packages that depend on React Native Reanimated.

This file is necessary for the project to run correctly.

## 13. Which files are absolutely necessary for the assignment submission

The core source files:

- `App.js`
- `src/`
- `assets/`
- `backend/`
- `database/`
- `package.json`
- `package-lock.json`
- `app.json`
- `babel.config.js`
- `metro.config.js`
- `firebase.json`
- `.firebaserc`
- `.gitignore`

## 14. Which files/folders are usually not necessary to commit

- `node_modules/`
- `.expo/`
- `dist/`
- temporary export folders
- local logs

## 15. Best short explanation to tell your lecturer

You can say this:

"I built the app in React Native with Expo and used Firebase for authentication and Firestore database storage. I also added a separate Node.js backend folder. I made the app role-based so students, lecturers, PRLs, and PLs see different sections. I used reusable components like buttons, inputs, and cards so I would not repeat the same UI code. I also used a shared auth hook to keep track of the logged-in user and one generic section system to handle repeated features like listing, searching, creating, editing, deleting, and exporting records."

## 16. Best honest explanation for the more advanced structure

You can say this:

"At first I noticed many modules had the same pattern, so instead of rewriting the same code for every role, I reused one list screen and one form screen and controlled them with configuration. That reduced duplication and made the app easier to maintain."

## 17. What to clean before final commit

Before final submission, only commit:

- source code
- assets
- Firebase rules/config
- package/config files needed to run the project

Do not commit:

- `node_modules`
- `.expo`
- `dist`
- temporary build outputs

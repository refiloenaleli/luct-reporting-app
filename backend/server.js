const http = require('node:http');
const { URL } = require('node:url');
const firebaseConfig = require('../database/firebase-client-config.json');

const PORT = Number(process.env.PORT || 3001);

const collections = [
  {
    name: 'users',
    purpose: 'Stores each user profile with name, email, and role.',
  },
  {
    name: 'reports',
    purpose: 'Stores lecturer lecture reports and PRL review feedback.',
  },
  {
    name: 'ratings',
    purpose: 'Stores student lecturer ratings and comments.',
  },
  {
    name: 'courseAssignments',
    purpose: 'Stores classes, courses, lecturer allocations, and planning details.',
  },
  {
    name: 'cloudMessages',
    purpose: 'Stores announcements and reminders shown inside the app.',
  },
];

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  response.end(JSON.stringify(payload, null, 2));
}

function handleHealth(response) {
  sendJson(response, 200, {
    status: 'ok',
    server: 'LIMKOKWING Node.js Backend',
    timestamp: new Date().toISOString(),
  });
}

function handleProjectInfo(response) {
  sendJson(response, 200, {
    projectId: firebaseConfig.projectId,
    authDomain: firebaseConfig.authDomain,
    storageBucket: firebaseConfig.storageBucket,
    backendType: 'Node.js server',
    databaseType: 'Firebase Firestore',
  });
}

function handleCollections(response) {
  sendJson(response, 200, {
    total: collections.length,
    collections,
  });
}

function handleHome(response) {
  sendJson(response, 200, {
    message: 'LIMKOKWING backend server is running.',
    endpoints: [
      '/api/health',
      '/api/project',
      '/api/collections',
    ],
  });
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    response.end();
    return;
  }

  if (request.method !== 'GET') {
    sendJson(response, 405, {
      error: 'Only GET requests are supported in this student-friendly backend starter.',
    });
    return;
  }

  if (requestUrl.pathname === '/') {
    handleHome(response);
    return;
  }

  if (requestUrl.pathname === '/api/health') {
    handleHealth(response);
    return;
  }

  if (requestUrl.pathname === '/api/project') {
    handleProjectInfo(response);
    return;
  }

  if (requestUrl.pathname === '/api/collections') {
    handleCollections(response);
    return;
  }

  sendJson(response, 404, {
    error: 'Route not found.',
  });
});

server.listen(PORT, () => {
  console.log(`LIMKOKWING backend server running on http://localhost:${PORT}`);
});

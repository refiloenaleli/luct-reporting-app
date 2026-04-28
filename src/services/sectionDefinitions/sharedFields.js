import { ROLE_LABELS } from '../userService';

export const ALL_ROLES = ['student', 'lecturer', 'prl', 'pl'];

export function createOptions(values) {
  return values.map((value) => ({
    label: value,
    value,
  }));
}

export function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

export function matchesLecturer(entry, user) {
  return normalize(entry.assignedLecturerEmail || entry.lecturerEmail) === normalize(user?.email);
}

export function isCreator(entry, user) {
  return entry?.createdBy === user?.uid;
}

export const reportFields = [
  {
    key: 'facultyName',
    label: 'Faculty Name',
    placeholder: 'Faculty of Information Communication Technology',
  },
  { key: 'className', label: 'Class Name', placeholder: 'BSEM 2A' },
  {
    key: 'week',
    label: 'Week of Reporting',
    placeholder: '6',
    keyboardType: 'numeric',
    type: 'number',
  },
  { key: 'date', label: 'Date of Lecture', placeholder: '2026-04-25' },
  { key: 'courseName', label: 'Course Name', placeholder: 'Mobile Device Programming' },
  {
    key: 'courseCode',
    label: 'Course Code',
    placeholder: 'BIMP2210',
    autoCapitalize: 'characters',
    transform: 'uppercase',
  },
  { key: 'lecturerName', label: 'Lecturer Name', placeholder: 'Lecturer name' },
  {
    key: 'studentsPresent',
    label: 'Students Present',
    placeholder: '28',
    keyboardType: 'numeric',
    type: 'number',
  },
  {
    key: 'totalStudents',
    label: 'Total Students',
    placeholder: '30',
    keyboardType: 'numeric',
    type: 'number',
  },
  { key: 'venue', label: 'Venue', placeholder: 'Lab B12' },
  { key: 'time', label: 'Time', placeholder: '10:00 AM - 12:00 PM' },
  {
    key: 'topic',
    label: 'Topic Taught',
    placeholder: 'Introduction to Mobile Interface Design',
  },
  {
    key: 'learningOutcomes',
    label: 'Learning Outcomes',
    placeholder: 'Students were able to explain the main principles covered in the lesson.',
    multiline: true,
  },
  {
    key: 'recommendations',
    label: 'Lecturer Recommendations',
    placeholder: 'More guided practice would help strengthen understanding before the next class.',
    multiline: true,
  },
];

export const courseFields = [
  {
    key: 'facultyName',
    label: 'Faculty Name',
    placeholder: 'Faculty of Information Communication Technology',
  },
  { key: 'className', label: 'Class Name', placeholder: 'BSEM 2A' },
  { key: 'courseName', label: 'Course Name', placeholder: 'Mobile Device Programming' },
  {
    key: 'courseCode',
    label: 'Course Code',
    placeholder: 'BIMP2210',
    autoCapitalize: 'characters',
    transform: 'uppercase',
  },
  {
    key: 'assignedLecturerName',
    label: 'Assigned Lecturer',
    placeholder: 'Mpho Lecturer',
  },
  {
    key: 'assignedLecturerEmail',
    label: 'Lecturer Email',
    placeholder: 'lecturer1@luct.test',
    autoCapitalize: 'none',
  },
  {
    key: 'totalStudents',
    label: 'Total Students',
    placeholder: '30',
    keyboardType: 'numeric',
    type: 'number',
  },
  { key: 'venue', label: 'Venue', placeholder: 'Lab B12' },
  { key: 'time', label: 'Scheduled Lecture Time', placeholder: '10:00 AM - 12:00 PM' },
  { key: 'semester', label: 'Semester', placeholder: 'Semester 2 2026' },
  { key: 'intake', label: 'Intake', placeholder: 'April 2026 Intake' },
  {
    key: 'assignmentStatus',
    label: 'Assignment Status',
    type: 'select',
    options: createOptions(['Draft', 'Assigned', 'Confirmed']),
  },
  {
    key: 'notes',
    label: 'Planning Notes',
    placeholder: 'Confirm venue and lecturer availability before publication.',
    multiline: true,
  },
];

export const ratingFields = [
  { key: 'courseName', label: 'Course Name', placeholder: 'Mobile Device Programming' },
  {
    key: 'courseCode',
    label: 'Course Code',
    placeholder: 'BIMP2210',
    autoCapitalize: 'characters',
    transform: 'uppercase',
  },
  { key: 'className', label: 'Class Name', placeholder: 'BSEM 2A' },
  { key: 'lecturerName', label: 'Lecturer Name', placeholder: 'Mpho Lecturer' },
  {
    key: 'lecturerEmail',
    label: 'Lecturer Email',
    placeholder: 'lecturer1@luct.test',
    autoCapitalize: 'none',
  },
  {
    key: 'ratingScore',
    label: 'Rating Score',
    type: 'select',
    options: createOptions(['1', '2', '3', '4', '5']),
  },
  { key: 'ratedOn', label: 'Rating Date', placeholder: '2026-04-25' },
  {
    key: 'ratingComment',
    label: 'Comment',
    placeholder: 'The lecture pace was clear and the examples were practical.',
    multiline: true,
  },
];

export const feedbackFields = [
  {
    key: 'prlStatus',
    label: 'Review Status',
    type: 'select',
    options: createOptions(['Pending', 'Reviewed', 'Needs Follow-up']),
  },
  { key: 'prlReviewDate', label: 'Review Date', placeholder: '2026-04-25' },
  {
    key: 'prlFeedback',
    label: 'PRL Feedback',
    placeholder: 'Lecture coverage is on track. Follow up on student participation next week.',
    multiline: true,
  },
];

export const messageFields = [
  { key: 'title', label: 'Message Title', placeholder: 'Semester briefing update' },
  {
    key: 'audienceRole',
    label: 'Audience',
    type: 'select',
    options: [{ label: 'All Roles', value: 'all' }].concat(
      ALL_ROLES.map((role) => ({
        label: ROLE_LABELS[role],
        value: role,
      }))
    ),
  },
  {
    key: 'channel',
    label: 'Channel',
    type: 'select',
    options: createOptions(['Announcement', 'Reminder', 'Follow-up']),
  },
  {
    key: 'priority',
    label: 'Priority',
    type: 'select',
    options: createOptions(['Low', 'Normal', 'High']),
  },
  { key: 'scheduledFor', label: 'Schedule', placeholder: '2026-04-25 09:00 AM' },
  {
    key: 'message',
    label: 'Message',
    placeholder: 'Please review the latest course schedule before class starts.',
    multiline: true,
  },
];

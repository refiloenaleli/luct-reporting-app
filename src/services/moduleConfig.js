import { ROLE_LABELS } from './userService';

const ALL_ROLES = ['student', 'lecturer', 'prl', 'pl'];

function createOptions(values) {
  return values.map((value) => ({
    label: value,
    value,
  }));
}

function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

function matchesLecturer(entry, user) {
  return normalize(entry.assignedLecturerEmail || entry.lecturerEmail) === normalize(user?.email);
}

function isCreator(entry, user) {
  return entry?.createdBy === user?.uid;
}

const reportFields = [
  { key: 'facultyName', label: 'Faculty Name', placeholder: 'Faculty of Information Communication Technology' },
  { key: 'className', label: 'Class Name', placeholder: 'BSEM 2A' },
  { key: 'week', label: 'Week of Reporting', placeholder: '6', keyboardType: 'numeric', type: 'number' },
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
  { key: 'studentsPresent', label: 'Students Present', placeholder: '28', keyboardType: 'numeric', type: 'number' },
  { key: 'totalStudents', label: 'Total Students', placeholder: '30', keyboardType: 'numeric', type: 'number' },
  { key: 'venue', label: 'Venue', placeholder: 'Lab B12' },
  { key: 'time', label: 'Time', placeholder: '10:00 AM - 12:00 PM' },
  { key: 'topic', label: 'Topic Taught', placeholder: 'Introduction to Mobile Interface Design' },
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

const courseFields = [
  { key: 'facultyName', label: 'Faculty Name', placeholder: 'Faculty of Information Communication Technology' },
  { key: 'className', label: 'Class Name', placeholder: 'BSEM 2A' },
  { key: 'courseName', label: 'Course Name', placeholder: 'Mobile Device Programming' },
  {
    key: 'courseCode',
    label: 'Course Code',
    placeholder: 'BIMP2210',
    autoCapitalize: 'characters',
    transform: 'uppercase',
  },
  { key: 'assignedLecturerName', label: 'Assigned Lecturer', placeholder: 'Mpho Lecturer' },
  {
    key: 'assignedLecturerEmail',
    label: 'Lecturer Email',
    placeholder: 'lecturer1@luct.test',
    autoCapitalize: 'none',
  },
  { key: 'totalStudents', label: 'Total Students', placeholder: '30', keyboardType: 'numeric', type: 'number' },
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

const ratingFields = [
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

const feedbackFields = [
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

const messageFields = [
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

export const MODULE_DEFINITIONS = [
  {
    id: 'lecturerReports',
    collection: 'reports',
    title: 'Reports',
    singularTitle: 'Report',
    workspace: true,
    roles: ['lecturer'],
    icon: 'document-text-outline',
    description: 'Create and manage weekly lecture reports for your classes.',
    searchPlaceholder: 'Search by course, class, venue, topic, or week',
    emptyTitle: 'No reports yet',
    emptyText: 'Your submitted lecture reports will appear here.',
    fields: reportFields,
    searchFields: ['facultyName', 'className', 'courseName', 'courseCode', 'venue', 'topic', 'week'],
    exportColumns: [
      { key: 'facultyName', label: 'Faculty Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'week', label: 'Week' },
      { key: 'date', label: 'Date' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'studentsPresent', label: 'Students Present' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'venue', label: 'Venue' },
      { key: 'time', label: 'Time' },
      { key: 'topic', label: 'Topic Taught' },
      { key: 'learningOutcomes', label: 'Learning Outcomes' },
      { key: 'recommendations', label: 'Lecturer Recommendations' },
    ],
    canCreate: ({ role }) => role === 'lecturer',
    canEdit: ({ entry, user, role }) => role === 'lecturer' && isCreator(entry, user),
    canDelete: ({ entry, user, role }) => role === 'lecturer' && isCreator(entry, user),
    filterEntries: ({ entries, user }) => entries.filter((entry) => isCreator(entry, user)),
    createButtonLabel: 'New Report',
    editButtonLabel: 'Edit',
    getInitialValues: ({ userProfile }) => ({
      lecturerName: userProfile?.name || '',
    }),
    buildPayload(formData, user) {
      return {
        facultyName: formData.facultyName,
        className: formData.className,
        week: formData.week,
        date: formData.date,
        courseName: formData.courseName,
        courseCode: formData.courseCode,
        lecturerName: formData.lecturerName,
        studentsPresent: formData.studentsPresent,
        totalStudents: formData.totalStudents,
        venue: formData.venue,
        time: formData.time,
        topic: formData.topic,
        learningOutcomes: formData.learningOutcomes,
        recommendations: formData.recommendations,
        createdBy: user.uid,
      };
    },
    validate(formData) {
      const errors = {};
      const studentsPresent = Number(formData.studentsPresent);
      const totalStudents = Number(formData.totalStudents);

      if (!Number.isNaN(studentsPresent) && studentsPresent < 0) {
        errors.studentsPresent = 'Students present cannot be negative.';
      }

      if (!Number.isNaN(totalStudents) && totalStudents <= 0) {
        errors.totalStudents = 'Total students must be greater than 0.';
      }

      if (
        !errors.studentsPresent &&
        !errors.totalStudents &&
        !Number.isNaN(studentsPresent) &&
        !Number.isNaN(totalStudents) &&
        studentsPresent > totalStudents
      ) {
        errors.studentsPresent = 'Students present cannot be more than total students.';
      }

      return errors;
    },
    getSummary(entry) {
      return {
        badge: entry.courseCode || 'REPORT',
        title: entry.courseName || 'Lecture Report',
        lines: [
          `${entry.className || '-'} | Week ${entry.week || '-'}`,
          `${entry.date || '-'} | ${entry.time || '-'}`,
          `Attendance: ${entry.studentsPresent || 0}/${entry.totalStudents || 0}`,
        ],
      };
    },
  },
  {
    id: 'studentMonitoring',
    collection: 'reports',
    title: 'Monitoring',
    singularTitle: 'Monitoring Record',
    workspace: true,
    roles: ['student'],
    icon: 'pulse-outline',
    description: 'Review lecture updates, outcomes, and lecturer notes for your classes.',
    searchPlaceholder: 'Search by course, lecturer, class, topic, or outcome',
    emptyTitle: 'Nothing to review yet',
    emptyText: 'Lecture updates will appear here once they have been shared.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'className', 'topic', 'learningOutcomes', 'recommendations'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'date', label: 'Date' },
      { key: 'topic', label: 'Topic Taught' },
      { key: 'learningOutcomes', label: 'Learning Outcomes' },
      { key: 'recommendations', label: 'Lecturer Recommendations' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.courseCode || 'COURSE',
        title: entry.courseName || 'Lecture Update',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `Topic: ${entry.topic || '-'}`,
          entry.learningOutcomes || entry.recommendations || 'More details will appear here when available.',
        ],
      };
    },
  },
  {
    id: 'studentRatings',
    collection: 'ratings',
    title: 'Rating',
    singularTitle: 'Rating',
    workspace: true,
    roles: ['student'],
    icon: 'star-outline',
    description: 'Rate lecturers and record feedback for each class experience.',
    searchPlaceholder: 'Search by course, lecturer, class, score, or comment',
    emptyTitle: 'No ratings submitted',
    emptyText: 'Submit a rating after attending a lecture.',
    fields: ratingFields,
    searchFields: ['courseName', 'courseCode', 'className', 'lecturerName', 'ratingComment', 'ratingScore'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'ratingScore', label: 'Rating Score' },
      { key: 'ratedOn', label: 'Rating Date' },
      { key: 'ratingComment', label: 'Comment' },
    ],
    canCreate: ({ role }) => role === 'student',
    canEdit: ({ entry, user, role }) => role === 'student' && isCreator(entry, user),
    canDelete: ({ entry, user, role }) => role === 'student' && isCreator(entry, user),
    createButtonLabel: 'New Rating',
    editButtonLabel: 'Edit',
    validate(formData) {
      const errors = {};
      const ratingScore = Number(formData.ratingScore);

      if (Number.isNaN(ratingScore) || ratingScore < 1 || ratingScore > 5) {
        errors.ratingScore = 'Rating score must be between 1 and 5.';
      }

      return errors;
    },
    buildPayload(formData, user, userProfile) {
      return {
        courseName: formData.courseName,
        courseCode: formData.courseCode,
        className: formData.className,
        lecturerName: formData.lecturerName,
        lecturerEmail: normalize(formData.lecturerEmail),
        ratingScore: formData.ratingScore,
        ratedOn: formData.ratedOn,
        ratingComment: formData.ratingComment,
        createdBy: user.uid,
        createdByName: userProfile?.name || '',
        createdByEmail: normalize(user.email),
      };
    },
    getSummary(entry) {
      return {
        badge: `${entry.ratingScore || '-'} / 5`,
        title: entry.courseName || 'Rating',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `${entry.courseCode || '-'} | ${entry.ratedOn || '-'}`,
          entry.ratingComment || 'No written feedback yet.',
        ],
      };
    },
  },
  {
    id: 'studentAttendance',
    collection: 'reports',
    title: 'Attendance',
    singularTitle: 'Attendance Record',
    workspace: true,
    roles: ['student'],
    icon: 'people-outline',
    description: 'View reported student attendance totals for each lecture.',
    searchPlaceholder: 'Search by course, lecturer, class, venue, or attendance',
    emptyTitle: 'No attendance updates yet',
    emptyText: 'Attendance information will appear here after each class update is submitted.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'className', 'venue'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'date', label: 'Date' },
      { key: 'studentsPresent', label: 'Students Present' },
      { key: 'totalStudents', label: 'Total Students' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: `${entry.studentsPresent || 0}/${entry.totalStudents || 0}`,
        title: entry.courseName || 'Attendance',
        lines: [
          `${entry.className || '-'} | ${entry.lecturerName || '-'}`,
          `${entry.date || '-'} | ${entry.venue || '-'}`,
          `Reported attendance for week ${entry.week || '-'}`,
        ],
      };
    },
  },
  {
    id: 'lecturerClasses',
    collection: 'courseAssignments',
    title: 'Classes',
    singularTitle: 'Class Record',
    workspace: true,
    roles: ['lecturer'],
    icon: 'school-outline',
    description: 'Review your assigned classes, venues, schedules, and student counts.',
    searchPlaceholder: 'Search by course, class, venue, semester, or intake',
    emptyTitle: 'No classes assigned',
    emptyText: 'Assigned classes will appear here once planning has been shared.',
    searchFields: ['facultyName', 'className', 'courseName', 'courseCode', 'assignedLecturerName', 'venue', 'semester', 'intake'],
    exportColumns: [
      { key: 'facultyName', label: 'Faculty Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'venue', label: 'Venue' },
      { key: 'time', label: 'Time' },
      { key: 'semester', label: 'Semester' },
      { key: 'intake', label: 'Intake' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    filterEntries: ({ entries, user }) => entries.filter((entry) => matchesLecturer(entry, user)),
    getSummary(entry) {
      return {
        badge: entry.courseCode || 'CLASS',
        title: entry.courseName || 'Assigned Class',
        lines: [
          `${entry.className || '-'} | ${entry.venue || '-'}`,
          `${entry.time || '-'} | ${entry.semester || '-'}`,
          `Students: ${entry.totalStudents || 0} | ${entry.intake || '-'}`,
        ],
      };
    },
  },
  {
    id: 'lecturerMonitoring',
    collection: 'reports',
    title: 'Monitoring',
    singularTitle: 'Monitoring Record',
    workspace: true,
    roles: ['lecturer'],
    icon: 'analytics-outline',
    description: 'Monitor the status of your submitted reports and PRL feedback.',
    searchPlaceholder: 'Search by course, class, week, topic, or PRL status',
    emptyTitle: 'Nothing to track yet',
    emptyText: 'Your submitted reports will appear here with review progress.',
    searchFields: ['courseName', 'courseCode', 'className', 'topic', 'prlStatus', 'prlFeedback'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'week', label: 'Week' },
      { key: 'topic', label: 'Topic' },
      { key: 'prlStatus', label: 'PRL Status' },
      { key: 'prlFeedback', label: 'PRL Feedback' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    filterEntries: ({ entries, user }) => entries.filter((entry) => isCreator(entry, user)),
    getSummary(entry) {
      return {
        badge: entry.prlStatus || 'Pending',
        title: entry.courseName || 'Report Monitoring',
        lines: [
          `${entry.className || '-'} | Week ${entry.week || '-'}`,
          `Topic: ${entry.topic || '-'}`,
          entry.prlFeedback || 'Feedback will appear here once it has been reviewed.',
        ],
      };
    },
  },
  {
    id: 'lecturerRatings',
    collection: 'ratings',
    title: 'Rating',
    singularTitle: 'Rating Record',
    workspace: true,
    roles: ['lecturer'],
    icon: 'star-half-outline',
    description: 'See how students rated your lectures and read their comments.',
    searchPlaceholder: 'Search by course, class, student, score, or comment',
    emptyTitle: 'No ratings yet',
    emptyText: 'Student ratings will appear here after they submit feedback.',
    searchFields: ['courseName', 'courseCode', 'className', 'createdByName', 'ratingComment', 'ratingScore'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'createdByName', label: 'Student' },
      { key: 'ratingScore', label: 'Rating Score' },
      { key: 'ratedOn', label: 'Rating Date' },
      { key: 'ratingComment', label: 'Comment' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    filterEntries: ({ entries, user }) =>
      entries.filter((entry) => normalize(entry.lecturerEmail) === normalize(user?.email)),
    getSummary(entry) {
      return {
        badge: `${entry.ratingScore || '-'} / 5`,
        title: entry.courseName || 'Student Rating',
        lines: [
          `${entry.className || '-'} | ${entry.createdByName || 'Student'}`,
          `${entry.courseCode || '-'} | ${entry.ratedOn || '-'}`,
          entry.ratingComment || 'No written feedback yet.',
        ],
      };
    },
  },
  {
    id: 'lecturerAttendance',
    collection: 'reports',
    title: 'Student Attendance',
    singularTitle: 'Attendance Summary',
    workspace: true,
    roles: ['lecturer'],
    icon: 'checkbox-outline',
    description: 'Review attendance snapshots recorded in your own lecture reports.',
    searchPlaceholder: 'Search by course, class, date, venue, or attendance',
    emptyTitle: 'No attendance summaries',
    emptyText: 'Attendance snapshots will appear here after you submit a report.',
    searchFields: ['courseName', 'courseCode', 'className', 'date', 'venue'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'date', label: 'Date' },
      { key: 'studentsPresent', label: 'Students Present' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'venue', label: 'Venue' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    filterEntries: ({ entries, user }) => entries.filter((entry) => isCreator(entry, user)),
    getSummary(entry) {
      return {
        badge: `${entry.studentsPresent || 0}/${entry.totalStudents || 0}`,
        title: entry.courseName || 'Attendance',
        lines: [
          `${entry.className || '-'} | Week ${entry.week || '-'}`,
          `${entry.date || '-'} | ${entry.venue || '-'}`,
          `Lecturer: ${entry.lecturerName || '-'}`,
        ],
      };
    },
  },
  {
    id: 'prlCourses',
    collection: 'courseAssignments',
    title: 'Courses',
    singularTitle: 'Course Assignment',
    workspace: true,
    roles: ['prl'],
    icon: 'book-outline',
    description: 'View all courses and lecturer allocations under your stream.',
    searchPlaceholder: 'Search by course, class, lecturer, semester, or intake',
    emptyTitle: 'No courses available',
    emptyText: 'Course planning updates will appear here once they are shared.',
    searchFields: ['facultyName', 'className', 'courseName', 'courseCode', 'assignedLecturerName', 'semester', 'intake'],
    exportColumns: [
      { key: 'facultyName', label: 'Faculty Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'semester', label: 'Semester' },
      { key: 'intake', label: 'Intake' },
      { key: 'assignmentStatus', label: 'Status' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.assignmentStatus || 'Assigned',
        title: entry.courseName || 'Course Assignment',
        lines: [
          `${entry.courseCode || '-'} | ${entry.assignedLecturerName || '-'}`,
          `${entry.className || '-'} | ${entry.venue || '-'}`,
          `${entry.semester || '-'} | ${entry.intake || '-'}`,
        ],
      };
    },
  },
  {
    id: 'prlReports',
    collection: 'reports',
    title: 'Reports',
    singularTitle: 'Report Review',
    workspace: true,
    roles: ['prl'],
    icon: 'chatbox-ellipses-outline',
    description: 'Review lecturer reports and share follow-up feedback where needed.',
    searchPlaceholder: 'Search by course, class, lecturer, week, or review status',
    emptyTitle: 'No reports to review',
    emptyText: 'Lecturer reports will be available here for PRL review.',
    fields: feedbackFields,
    searchFields: ['courseName', 'courseCode', 'className', 'lecturerName', 'topic', 'prlStatus', 'prlFeedback'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'week', label: 'Week' },
      { key: 'prlStatus', label: 'Review Status' },
      { key: 'prlReviewDate', label: 'Review Date' },
      { key: 'prlFeedback', label: 'PRL Feedback' },
    ],
    canCreate: () => false,
    canEdit: ({ role }) => role === 'prl',
    canDelete: () => false,
    editButtonLabel: 'Review',
    validate(formData) {
      const errors = {};

      if (!String(formData.prlFeedback || '').trim()) {
        errors.prlFeedback = 'PRL feedback is required.';
      }

      return errors;
    },
    getSummary(entry) {
      return {
        badge: entry.prlStatus || 'Pending',
        title: entry.courseName || 'Lecture Report',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `Week ${entry.week || '-'} | ${entry.topic || '-'}`,
          entry.prlFeedback || 'Feedback will appear here once the review is complete.',
        ],
      };
    },
  },
  {
    id: 'prlMonitoring',
    collection: 'reports',
    title: 'Monitoring',
    singularTitle: 'Monitoring Record',
    workspace: true,
    roles: ['prl'],
    icon: 'bar-chart-outline',
    description: 'Monitor teaching coverage, attendance, and review status across reports.',
    searchPlaceholder: 'Search by course, lecturer, class, status, or topic',
    emptyTitle: 'No monitoring data',
    emptyText: 'Updates will appear here as reports are submitted.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'className', 'prlStatus', 'topic'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'studentsPresent', label: 'Students Present' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'prlStatus', label: 'PRL Status' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.prlStatus || 'Open',
        title: entry.courseName || 'Monitoring Record',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `Attendance: ${entry.studentsPresent || 0}/${entry.totalStudents || 0}`,
          `Topic: ${entry.topic || '-'}`,
        ],
      };
    },
  },
  {
    id: 'prlRatings',
    collection: 'ratings',
    title: 'Rating',
    singularTitle: 'Rating Record',
    workspace: true,
    roles: ['prl'],
    icon: 'star-outline',
    description: 'Review lecturer ratings and student feedback across modules.',
    searchPlaceholder: 'Search by course, lecturer, student, score, or comment',
    emptyTitle: 'No rating data',
    emptyText: 'Student feedback will appear here when it is available.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'createdByName', 'ratingComment', 'ratingScore'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'createdByName', label: 'Student' },
      { key: 'ratingScore', label: 'Rating Score' },
      { key: 'ratingComment', label: 'Comment' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: `${entry.ratingScore || '-'} / 5`,
        title: entry.courseName || 'Rating',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `${entry.createdByName || 'Student'} | ${entry.ratedOn || '-'}`,
          entry.ratingComment || 'No written feedback yet.',
        ],
      };
    },
  },
  {
    id: 'prlClasses',
    collection: 'courseAssignments',
    title: 'Classes',
    singularTitle: 'Class Record',
    workspace: true,
    roles: ['prl'],
    icon: 'school-outline',
    description: 'Check allocated classes, venues, and lecturer coverage across the stream.',
    searchPlaceholder: 'Search by class, course, lecturer, venue, or intake',
    emptyTitle: 'No class updates yet',
    emptyText: 'Class details will appear here once course planning is complete.',
    searchFields: ['className', 'courseName', 'courseCode', 'assignedLecturerName', 'venue', 'intake'],
    exportColumns: [
      { key: 'className', label: 'Class Name' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'venue', label: 'Venue' },
      { key: 'time', label: 'Time' },
      { key: 'intake', label: 'Intake' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.courseCode || 'CLASS',
        title: entry.className || 'Class Record',
        lines: [
          `${entry.courseName || '-'} | ${entry.assignedLecturerName || '-'}`,
          `${entry.venue || '-'} | ${entry.time || '-'}`,
          `${entry.intake || '-'} | ${entry.assignmentStatus || '-'}`,
        ],
      };
    },
  },
  {
    id: 'plCourses',
    collection: 'courseAssignments',
    title: 'Courses',
    singularTitle: 'Course Assignment',
    workspace: true,
    roles: ['pl'],
    icon: 'layers-outline',
    description: 'Add course assignments and allocate lecturers to classes.',
    searchPlaceholder: 'Search by course, class, lecturer, status, semester, or intake',
    emptyTitle: 'No course assignments',
    emptyText: 'Create your first course plan to start assigning lecturers and classes.',
    fields: courseFields,
    searchFields: ['facultyName', 'className', 'courseName', 'courseCode', 'assignedLecturerName', 'assignedLecturerEmail', 'semester', 'intake', 'assignmentStatus'],
    exportColumns: [
      { key: 'facultyName', label: 'Faculty Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'assignedLecturerEmail', label: 'Lecturer Email' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'venue', label: 'Venue' },
      { key: 'time', label: 'Time' },
      { key: 'semester', label: 'Semester' },
      { key: 'intake', label: 'Intake' },
      { key: 'assignmentStatus', label: 'Status' },
    ],
    canCreate: ({ role }) => role === 'pl',
    canEdit: ({ role }) => role === 'pl',
    canDelete: ({ role }) => role === 'pl',
    createButtonLabel: 'New Course',
    editButtonLabel: 'Edit',
    buildPayload(formData, user, userProfile) {
      return {
        facultyName: formData.facultyName,
        className: formData.className,
        courseName: formData.courseName,
        courseCode: formData.courseCode,
        assignedLecturerName: formData.assignedLecturerName,
        assignedLecturerEmail: normalize(formData.assignedLecturerEmail),
        totalStudents: formData.totalStudents,
        venue: formData.venue,
        time: formData.time,
        semester: formData.semester,
        intake: formData.intake,
        assignmentStatus: formData.assignmentStatus,
        notes: formData.notes,
        createdBy: user.uid,
        createdByName: userProfile?.name || '',
      };
    },
    validate(formData) {
      const errors = {};
      const totalStudents = Number(formData.totalStudents);

      if (Number.isNaN(totalStudents) || totalStudents <= 0) {
        errors.totalStudents = 'Total students must be greater than 0.';
      }

      return errors;
    },
    getSummary(entry) {
      return {
        badge: entry.assignmentStatus || 'Draft',
        title: entry.courseName || 'Course Assignment',
        lines: [
          `${entry.courseCode || '-'} | ${entry.className || '-'}`,
          `${entry.assignedLecturerName || '-'} | ${entry.assignedLecturerEmail || '-'}`,
          `${entry.semester || '-'} | ${entry.intake || '-'}`,
        ],
      };
    },
  },
  {
    id: 'plReports',
    collection: 'reports',
    title: 'Reports',
    singularTitle: 'Report',
    workspace: true,
    roles: ['pl'],
    icon: 'document-lock-outline',
    description: 'View lecturer reports together with PRL review status and feedback.',
    searchPlaceholder: 'Search by course, lecturer, class, topic, or PRL status',
    emptyTitle: 'No reports available',
    emptyText: 'Lecturer reports will appear here once submitted.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'className', 'topic', 'prlStatus', 'prlFeedback'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'week', label: 'Week' },
      { key: 'prlStatus', label: 'PRL Status' },
      { key: 'prlFeedback', label: 'PRL Feedback' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.prlStatus || 'Open',
        title: entry.courseName || 'Report',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `Week ${entry.week || '-'} | ${entry.topic || '-'}`,
          entry.prlFeedback || 'Feedback will appear here once the review is complete.',
        ],
      };
    },
  },
  {
    id: 'plMonitoring',
    collection: 'reports',
    title: 'Monitoring',
    singularTitle: 'Monitoring Record',
    workspace: true,
    roles: ['pl'],
    icon: 'stats-chart-outline',
    description: 'Track reporting coverage, attendance, and review progress across the programme.',
    searchPlaceholder: 'Search by course, lecturer, class, topic, or status',
    emptyTitle: 'No updates yet',
    emptyText: 'This section will fill up as reports are submitted.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'className', 'topic', 'prlStatus'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'className', label: 'Class Name' },
      { key: 'studentsPresent', label: 'Students Present' },
      { key: 'totalStudents', label: 'Total Students' },
      { key: 'prlStatus', label: 'PRL Status' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.prlStatus || 'Open',
        title: entry.courseName || 'Monitoring Record',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `Attendance: ${entry.studentsPresent || 0}/${entry.totalStudents || 0}`,
          `Topic: ${entry.topic || '-'}`,
        ],
      };
    },
  },
  {
    id: 'plClasses',
    collection: 'courseAssignments',
    title: 'Classes',
    singularTitle: 'Class Record',
    workspace: true,
    roles: ['pl'],
    icon: 'albums-outline',
    description: 'Inspect class group allocations, venues, and lecturer coverage.',
    searchPlaceholder: 'Search by class, course, lecturer, status, or venue',
    emptyTitle: 'No class updates yet',
    emptyText: 'Class details will appear here once course planning is in place.',
    searchFields: ['className', 'courseName', 'courseCode', 'assignedLecturerName', 'venue', 'assignmentStatus'],
    exportColumns: [
      { key: 'className', label: 'Class Name' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'venue', label: 'Venue' },
      { key: 'time', label: 'Time' },
      { key: 'assignmentStatus', label: 'Status' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.assignmentStatus || 'Assigned',
        title: entry.className || 'Class Record',
        lines: [
          `${entry.courseName || '-'} | ${entry.courseCode || '-'}`,
          `${entry.assignedLecturerName || '-'} | ${entry.venue || '-'}`,
          `${entry.time || '-'} | ${entry.intake || '-'}`,
        ],
      };
    },
  },
  {
    id: 'plLectures',
    collection: 'courseAssignments',
    title: 'Lectures',
    singularTitle: 'Lecturer Allocation',
    workspace: true,
    roles: ['pl'],
    icon: 'person-circle-outline',
    description: 'Review lecturer allocations, emails, and scheduled teaching loads.',
    searchPlaceholder: 'Search by lecturer, email, course, class, or semester',
    emptyTitle: 'No lecturer allocations',
    emptyText: 'Lecturer allocations will appear here once classes have been assigned.',
    searchFields: ['assignedLecturerName', 'assignedLecturerEmail', 'courseName', 'courseCode', 'className', 'semester'],
    exportColumns: [
      { key: 'assignedLecturerName', label: 'Lecturer' },
      { key: 'assignedLecturerEmail', label: 'Lecturer Email' },
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'className', label: 'Class Name' },
      { key: 'semester', label: 'Semester' },
      { key: 'time', label: 'Time' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: entry.assignedLecturerName || 'Lecturer',
        title: entry.courseName || 'Lecturer Allocation',
        lines: [
          `${entry.assignedLecturerEmail || '-'} | ${entry.className || '-'}`,
          `${entry.courseCode || '-'} | ${entry.time || '-'}`,
          `${entry.semester || '-'} | ${entry.intake || '-'}`,
        ],
      };
    },
  },
  {
    id: 'plRatings',
    collection: 'ratings',
    title: 'Rating',
    singularTitle: 'Rating Record',
    workspace: true,
    roles: ['pl'],
    icon: 'ribbon-outline',
    description: 'Review lecturer ratings and student sentiment across the programme.',
    searchPlaceholder: 'Search by course, lecturer, student, score, or comment',
    emptyTitle: 'No ratings available',
    emptyText: 'Ratings will appear here after students submit feedback.',
    searchFields: ['courseName', 'courseCode', 'lecturerName', 'createdByName', 'ratingComment', 'ratingScore'],
    exportColumns: [
      { key: 'courseName', label: 'Course Name' },
      { key: 'courseCode', label: 'Course Code' },
      { key: 'lecturerName', label: 'Lecturer Name' },
      { key: 'createdByName', label: 'Student' },
      { key: 'ratingScore', label: 'Rating Score' },
      { key: 'ratingComment', label: 'Comment' },
    ],
    canCreate: () => false,
    canEdit: () => false,
    canDelete: () => false,
    getSummary(entry) {
      return {
        badge: `${entry.ratingScore || '-'} / 5`,
        title: entry.courseName || 'Rating',
        lines: [
          `${entry.lecturerName || '-'} | ${entry.className || '-'}`,
          `${entry.createdByName || 'Student'} | ${entry.ratedOn || '-'}`,
          entry.ratingComment || 'No written feedback yet.',
        ],
      };
    },
  },
  {
    id: 'cloudMessages',
    collection: 'cloudMessages',
    title: 'Messages',
    singularTitle: 'Message',
    workspace: false,
    roles: ALL_ROLES,
    icon: 'mail-outline',
    description: 'Announcements and reminders shared with the right people at the right time.',
    searchPlaceholder: 'Search by title, channel, priority, audience, or message text',
    emptyTitle: 'No messages yet',
    emptyText: 'Announcements will appear here for the relevant audience.',
    fields: messageFields,
    searchFields: ['title', 'channel', 'priority', 'audienceRole', 'message'],
    exportColumns: [
      { key: 'title', label: 'Title' },
      { key: 'audienceRole', label: 'Audience' },
      { key: 'channel', label: 'Channel' },
      { key: 'priority', label: 'Priority' },
      { key: 'scheduledFor', label: 'Schedule' },
      { key: 'message', label: 'Message' },
    ],
    canCreate: ({ role }) => role === 'prl' || role === 'pl',
    canEdit: ({ entry, user, role }) => (role === 'prl' || role === 'pl') && isCreator(entry, user),
    canDelete: ({ entry, user, role }) => (role === 'prl' || role === 'pl') && isCreator(entry, user),
    createButtonLabel: 'New Message',
    editButtonLabel: 'Edit',
    filterEntries: ({ entries, role }) =>
      entries.filter((entry) => entry.audienceRole === 'all' || entry.audienceRole === role),
    buildPayload(formData, user, userProfile) {
      return {
        title: formData.title,
        audienceRole: formData.audienceRole,
        channel: formData.channel,
        priority: formData.priority,
        scheduledFor: formData.scheduledFor,
        message: formData.message,
        createdBy: user.uid,
        createdByName: userProfile?.name || '',
      };
    },
    getSummary(entry) {
      const audience = entry.audienceRole === 'all' ? 'All Roles' : ROLE_LABELS[entry.audienceRole] || entry.audienceRole;

      return {
        badge: entry.priority || 'Normal',
        title: entry.title || 'Message',
        lines: [
          `${entry.channel || '-'} | ${audience}`,
          entry.scheduledFor || 'No date set',
          entry.message || '',
        ],
      };
    },
  },
];

export const MODULE_MAP = MODULE_DEFINITIONS.reduce((accumulator, definition) => {
  accumulator[definition.id] = definition;
  return accumulator;
}, {});

export function getModuleDefinition(moduleId) {
  return MODULE_MAP[moduleId];
}

export function getModulesForRole(role, options = {}) {
  const { includeMessages = true } = options;

  return MODULE_DEFINITIONS.filter((definition) => {
    if (!definition.roles.includes(role)) {
      return false;
    }

    if (!includeMessages && definition.id === 'cloudMessages') {
      return false;
    }

    return true;
  });
}

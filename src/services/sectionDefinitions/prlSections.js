import { feedbackFields } from './sharedFields';

export const prlSections = [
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
    searchFields: [
      'facultyName',
      'className',
      'courseName',
      'courseCode',
      'assignedLecturerName',
      'semester',
      'intake',
    ],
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
    searchFields: [
      'courseName',
      'courseCode',
      'className',
      'lecturerName',
      'topic',
      'prlStatus',
      'prlFeedback',
    ],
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
    searchFields: [
      'courseName',
      'courseCode',
      'lecturerName',
      'createdByName',
      'ratingComment',
      'ratingScore',
    ],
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
];

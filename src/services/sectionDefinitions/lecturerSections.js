import { isCreator, matchesLecturer, reportFields } from './sharedFields';

export const lecturerSections = [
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
    searchFields: [
      'facultyName',
      'className',
      'courseName',
      'courseCode',
      'assignedLecturerName',
      'venue',
      'semester',
      'intake',
    ],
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
    searchFields: [
      'courseName',
      'courseCode',
      'className',
      'createdByName',
      'ratingComment',
      'ratingScore',
    ],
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
      entries.filter((entry) => {
        const lecturerEmail = String(entry.lecturerEmail || '').trim().toLowerCase();
        const currentEmail = String(user?.email || '').trim().toLowerCase();
        return lecturerEmail === currentEmail;
      }),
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
];

import { normalize, ratingFields } from './sharedFields';

export const studentSections = [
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
    searchFields: [
      'courseName',
      'courseCode',
      'lecturerName',
      'className',
      'topic',
      'learningOutcomes',
      'recommendations',
    ],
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
          entry.learningOutcomes ||
            entry.recommendations ||
            'More details will appear here when available.',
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
    searchFields: [
      'courseName',
      'courseCode',
      'className',
      'lecturerName',
      'ratingComment',
      'ratingScore',
    ],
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
    canEdit: ({ entry, user, role }) => role === 'student' && entry?.createdBy === user?.uid,
    canDelete: ({ entry, user, role }) => role === 'student' && entry?.createdBy === user?.uid,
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
];

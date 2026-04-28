import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { getModuleDefinition, getModulesForRole } from './sectionDefinitions';
import { ROLE_LABELS } from './userService';

export { getModuleDefinition };

function sanitizeValue(field, value) {
  const stringValue = String(value ?? '');

  if (field.type === 'number') {
    return Number(stringValue);
  }

  const trimmedValue = stringValue.trim();

  if (field.transform === 'uppercase') {
    return trimmedValue.toUpperCase();
  }

  return trimmedValue;
}

export function createEmptyModuleData(moduleId, user, userProfile) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const values = (moduleDefinition.fields || []).reduce((result, field) => {
    result[field.key] = '';
    return result;
  }, {});

  if (moduleDefinition.getInitialValues) {
    Object.assign(values, moduleDefinition.getInitialValues({ user, userProfile }));
  }

  return values;
}

export function mapEntryToFormData(moduleId, entry) {
  const moduleDefinition = getModuleDefinition(moduleId);

  return (moduleDefinition.fields || []).reduce((result, field) => {
    const rawValue = entry[field.key];

    result[field.key] =
      field.type === 'number'
        ? rawValue === undefined || rawValue === null
          ? ''
          : String(rawValue)
        : String(rawValue ?? '');

    return result;
  }, {});
}

function sanitizeModuleData(moduleId, formData) {
  const moduleDefinition = getModuleDefinition(moduleId);

  return (moduleDefinition.fields || []).reduce((result, field) => {
    result[field.key] = sanitizeValue(field, formData[field.key]);
    return result;
  }, {});
}

export function validateModuleData(moduleId, formData) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const errors = {};

  (moduleDefinition.fields || []).forEach((field) => {
    const value = String(formData[field.key] ?? '').trim();

    if (!value) {
      errors[field.key] = 'This field is required.';
      return;
    }

    if (field.type === 'number' && Number.isNaN(Number(value))) {
      errors[field.key] = 'Enter a valid number.';
    }
  });

  const customErrors = moduleDefinition.validate ? moduleDefinition.validate(formData) : {};

  return {
    ...errors,
    ...customErrors,
  };
}

export function formatTimestamp(value, includeTime = false) {
  if (!value) {
    return 'Pending timestamp';
  }

  if (typeof value.toDate === 'function') {
    return includeTime ? value.toDate().toLocaleString() : value.toDate().toLocaleDateString();
  }

  return String(value);
}

export function getModuleSummary(moduleId, entry) {
  return getModuleDefinition(moduleId).getSummary(entry);
}

export function searchModuleEntries(moduleId, entries, search) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const searchValue = search.trim().toLowerCase();

  if (!searchValue) {
    return entries;
  }

  return entries.filter((entry) =>
    moduleDefinition.searchFields.some((fieldKey) =>
      String(entry[fieldKey] ?? '')
        .toLowerCase()
        .includes(searchValue)
    )
  );
}

export function filterEntriesForContext(moduleId, entries, context) {
  const moduleDefinition = getModuleDefinition(moduleId);

  if (moduleDefinition.filterEntries) {
    return moduleDefinition.filterEntries({
      ...context,
      entries,
    });
  }

  return entries;
}

export function canCreateEntry(moduleId, context) {
  const moduleDefinition = getModuleDefinition(moduleId);
  return moduleDefinition.canCreate ? moduleDefinition.canCreate(context) : false;
}

export function canEditEntry(moduleId, context) {
  const moduleDefinition = getModuleDefinition(moduleId);
  return moduleDefinition.canEdit ? moduleDefinition.canEdit(context) : false;
}

export function canDeleteEntry(moduleId, context) {
  const moduleDefinition = getModuleDefinition(moduleId);
  return moduleDefinition.canDelete ? moduleDefinition.canDelete(context) : false;
}

export function getRoleWorkspaceModules(role) {
  return getModulesForRole(role, { includeMessages: false }).filter(
    (definition) => definition.workspace !== false
  );
}

export function getAudienceLabel(role) {
  return role === 'all' ? 'All Roles' : ROLE_LABELS[role] || role;
}

export async function findCourseAssignmentByCodeForLecturer(courseCode, lecturerEmail) {
  const normalizedCode = String(courseCode || '').trim().toUpperCase();
  const normalizedEmail = String(lecturerEmail || '').trim().toLowerCase();

  if (!normalizedCode || !normalizedEmail) {
    return null;
  }

  const assignmentQuery = query(
    collection(db, 'courseAssignments'),
    where('courseCode', '==', normalizedCode),
    where('assignedLecturerEmail', '==', normalizedEmail),
    limit(1)
  );

  const snapshot = await getDocs(assignmentQuery);

  if (snapshot.empty) {
    return null;
  }

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
}

export function buildSuggestedReportValues(assignment, userProfile) {
  if (!assignment) {
    return {
      lecturerName: userProfile?.name || '',
    };
  }

  return {
    facultyName: assignment.facultyName || '',
    className: assignment.className || '',
    courseName: assignment.courseName || '',
    courseCode: assignment.courseCode || '',
    lecturerName: assignment.assignedLecturerName || userProfile?.name || '',
    totalStudents:
      assignment.totalStudents === undefined || assignment.totalStudents === null
        ? ''
        : String(assignment.totalStudents),
    venue: assignment.venue || '',
    time: assignment.time || '',
  };
}

export function subscribeToModuleEntries(moduleId, onData, onError) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const moduleCollection = collection(db, moduleDefinition.collection);
  const moduleQuery = query(moduleCollection, orderBy('createdAt', 'desc'));

  return onSnapshot(
    moduleQuery,
    (snapshot) => {
      const entries = snapshot.docs.map((snapshotEntry) => ({
        id: snapshotEntry.id,
        ...snapshotEntry.data(),
      }));

      onData(entries);
    },
    onError
  );
}

export async function createModuleEntry(moduleId, formData, user, userProfile) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const sanitizedData = sanitizeModuleData(moduleId, formData);
  const payload = moduleDefinition.buildPayload
    ? moduleDefinition.buildPayload(sanitizedData, user, userProfile)
    : sanitizedData;

  return addDoc(collection(db, moduleDefinition.collection), {
    ...payload,
    createdAt: serverTimestamp(),
  });
}

export async function updateModuleEntry(moduleId, entryId, formData) {
  const moduleDefinition = getModuleDefinition(moduleId);
  const sanitizedData = sanitizeModuleData(moduleId, formData);
  const payload = moduleDefinition.buildUpdatePayload
    ? moduleDefinition.buildUpdatePayload(sanitizedData)
    : sanitizedData;

  return updateDoc(doc(db, moduleDefinition.collection, entryId), payload);
}

export async function deleteModuleEntry(moduleId, entryId) {
  const moduleDefinition = getModuleDefinition(moduleId);
  return deleteDoc(doc(db, moduleDefinition.collection, entryId));
}

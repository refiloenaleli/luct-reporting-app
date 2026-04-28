import { lecturerSections } from './sectionDefinitions/lecturerSections';
import { messagesSection } from './sectionDefinitions/messagesSection';
import { plSections } from './sectionDefinitions/plSections';
import { prlSections } from './sectionDefinitions/prlSections';
import { studentSections } from './sectionDefinitions/studentSections';

export const MODULE_DEFINITIONS = [
  ...lecturerSections,
  ...studentSections,
  ...prlSections,
  ...plSections,
  messagesSection,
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

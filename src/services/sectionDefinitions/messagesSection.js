import { ROLE_LABELS } from '../userService';
import { ALL_ROLES, isCreator, messageFields } from './sharedFields';

export const messagesSection = {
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
  canEdit: ({ entry, user, role }) =>
    (role === 'prl' || role === 'pl') && isCreator(entry, user),
  canDelete: ({ entry, user, role }) =>
    (role === 'prl' || role === 'pl') && isCreator(entry, user),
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
    const audience =
      entry.audienceRole === 'all'
        ? 'All Roles'
        : ROLE_LABELS[entry.audienceRole] || entry.audienceRole;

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
};

import React from 'react';
import ModuleListScreen from './ModuleListScreen';

export default function MessagesScreen(props) {
  return <ModuleListScreen {...props} moduleId="cloudMessages" titleOverride="Messages" />;
}

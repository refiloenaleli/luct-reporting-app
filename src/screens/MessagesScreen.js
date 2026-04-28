import React from 'react';
import RecordsScreen from './RecordsScreen';

export default function MessagesScreen(props) {
  return <RecordsScreen {...props} moduleId="cloudMessages" titleOverride="Messages" />;
}

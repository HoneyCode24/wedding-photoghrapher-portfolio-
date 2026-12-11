import { useContext } from 'react';
import { DarkroomContext } from './DarkroomContext';

export const useDarkroom = () => {
  const context = useContext(DarkroomContext);
  if (!context) {
    throw new Error('useDarkroom must be used within a DarkroomProvider');
  }
  return context;
};


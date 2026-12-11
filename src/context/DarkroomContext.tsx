import React, { createContext, useState, type ReactNode } from 'react';
import { soundEngine } from '../utils/audio';

export interface DarkroomContextType {
  isContactSheet: boolean;
  toggleContactSheet: () => void;
}

export const DarkroomContext = createContext<DarkroomContextType | undefined>(undefined);

export const DarkroomProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isContactSheet, setIsContactSheet] = useState(false);

  const toggleContactSheet = () => {
    soundEngine.playShutter();
    setIsContactSheet((prev) => !prev);
  };

  return (
    <DarkroomContext.Provider value={{ isContactSheet, toggleContactSheet }}>
      {children}
    </DarkroomContext.Provider>
  );
};

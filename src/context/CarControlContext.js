// src/context/CarControlContext.js

import React, { createContext, useContext } from 'react';
import { useCarControls } from '../hooks/useCarControls';

const CarControlContext = createContext();

export const CarControlProvider = ({ children }) => {
  const carControls = useCarControls();

  return (
    <CarControlContext.Provider value={carControls}>
      {children}
    </CarControlContext.Provider>
  );
};

export const useCarControlContext = () => {
  const context = useContext(CarControlContext);
  
  if (!context) {
    throw new Error(
      'useCarControlContext must be used within a CarControlProvider'
    );
  }
  
  return context;
};
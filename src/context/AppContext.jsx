/**
 * App Context
 * Global state management using Context API
 */
import React, { createContext, useReducer } from 'react';
import reducer, { initialState, actionTypes } from './reducer';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch, actionTypes }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

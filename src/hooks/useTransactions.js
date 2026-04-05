/**
 * useTransactions Hook
 * Custom hook for transaction management
 */
import { useContext, useCallback } from 'react';
import { AppContext } from '../context/AppContext';
import { actionTypes } from '../context/reducer';

export const useTransactions = () => {
  const { state, dispatch } = useContext(AppContext);

  const addTransaction = useCallback((transaction) => {
    dispatch({
      type: actionTypes.ADD_TRANSACTION,
      payload: transaction,
    });
  }, [dispatch]);

  const deleteTransaction = useCallback((id) => {
    dispatch({
      type: actionTypes.DELETE_TRANSACTION,
      payload: id,
    });
  }, [dispatch]);

  const setTransactions = useCallback((transactions) => {
    dispatch({
      type: actionTypes.SET_TRANSACTIONS,
      payload: transactions,
    });
  }, [dispatch]);

  return {
    transactions: state.transactions,
    addTransaction,
    deleteTransaction,
    setTransactions,
  };
};

export default useTransactions;

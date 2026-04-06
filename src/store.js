import { createStore,applyMiddleware } from "redux";
import loggerMiddleware from "./loggerMiddleware";

const initialState = {
  income: 0,
  expenses: 0
};

const financeReducer = (state = initialState, action) => {
  switch (action.type) {

    case "ADD_INCOME":
      return {
        ...state,
        income: state.income + action.payload
      };

    case "ADD_EXPENSE": // ✅ FIXED
      return {
        ...state,
        expenses: state.expenses + action.payload
      };

    default:
      return state; // ✅ FIXED
  }
};

const store=createStore(financeReducer,applyMiddleware(loggerMiddleware))
export default store;
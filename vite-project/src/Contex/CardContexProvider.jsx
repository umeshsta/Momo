import React, { createContext, useReducer } from "react";
import cartReducer from "./CartReducer.jsx";

export const CardContext = createContext();

const initialState = {
  cart: [],
};

const CardContexProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CardContext.Provider value={{ state, dispatch }}>
      {children}
    </CardContext.Provider>
  );
};

export default CardContexProvider;

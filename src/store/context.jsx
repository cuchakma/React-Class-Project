import { useReducer } from "react";
import { reducer } from "./reducer";
import { createContext } from "react";
import { defaultState } from "./defaultState";
// import useAppReducer from "../customHooks/useAppReducer";

const ThemeContext = createContext(null);

const ThemeContextProvider = ({ children }) => {
    // const [state, dispatch] = useAppReducer;
  const [state, dispatch] = useReducer(reducer, defaultState);
  return (
    <ThemeContext.Provider
      value={{ dispatch: dispatch, state: state }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeContextProvider };

import { useReducer } from "react";
import { defaultState } from "../store/defaultState";
import { reducer } from "../store/reducer";

const useAppReducer = () => {
    const [state, dispatch] = useReducer(reducer, defaultState);
    return [state, dispatch];
}

export default useAppReducer;


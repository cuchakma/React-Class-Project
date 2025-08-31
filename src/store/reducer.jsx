import { actions } from "./actions"

export const reducer = (state, action) => {
    return actions(state, action);   
}
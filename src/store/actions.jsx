export const actions = (defaultState, actionType) => {
    switch(actionType.type) {
        case 'phone':
            return {
                ...defaultState,
                'phone':actionType.payload
            };
        case 'name':
            return {
                ...defaultState,
                'name':actionType.payload
            };
        case 'save':
            defaultState?.list?.push(actionType.payload);
            return {
                ...defaultState
            }
    } 
}
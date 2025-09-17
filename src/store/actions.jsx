export const actions = (defaultState, actionType) => {
  switch (actionType.type) {
    case "phone":
      return {
        ...defaultState,
        phone: actionType.payload,
      };
    case "name":
      return {
        ...defaultState,
        name: actionType.payload,
      };
    case "save":{
      const name = defaultState.name.trim()
      const phone = defaultState.phone.trim()
      if (!name || !phone) {
        alert("Please enter both title and author.");
      }
      const newPhone = {
        id: new Date().getTime().toString(),
        name: name,
        phone: phone,
      };
      return {
        ...defaultState,
        list : [ ...defaultState.list, newPhone],
        id: "",
        name: "",
        phone: "",

      }
    }
    default:
      return defaultState;
  }
}

import { useContext } from "react";
// import useAppReducer from "../customHooks/useAppReducer";
import { ThemeContext } from "../store/context";

const ListComponent = () => {
  const phoneNumbers = useContext(ThemeContext);
  console.log(phoneNumbers.state);
  return (
    <div className="list">
      <ul>
        {phoneNumbers.state.list.map((item)=> {
          return (
            <li key={item.id}>
          <a href={`tel:${item.phone}`} className="">
            <span>{item.name.toUpperCase()}</span>
            {/* <i className="fa fa-arrow-right"></i> */}
          </a>
        </li>
          )
        })}
      </ul>
    </div>
  );
};

export default ListComponent;

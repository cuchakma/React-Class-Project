import useAppReducer from "../customHooks/useAppReducer";

const ListComponent = () => {
    const [state] = useAppReducer();
    
    return  <div className="list">
      <ul>
        <li>
          <a href="#" className="">
            <span>Greg</span>
            <i className="fa fa-arrow-right"></i>
          </a>
        </li>
        <li>
          <a href="#" className="">
            <span>Jane</span>
            <i className="fa fa-arrow-right"></i>
          </a>
        </li>
      </ul>
    </div>
}


export default ListComponent;
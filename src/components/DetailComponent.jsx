// import useAppReducer from "../customHooks/useAppReducer";
import { useContext } from "react";
import { ThemeContext } from "../store/context";

const DetailComponent = () => {
    // const [state, dispatch] = useAppReducer();
    const phoneContext = useContext(ThemeContext);
    
    return  <div className="detail">
                <div className="header">
                    <div className="body">New Contact</div>
                    <span></span>
            </div>
            <div className="form-container">
                <div className="form-group">
                    <label htmlFor="Name">Name</label>
                    <input type="text" id="Name" name="Name" value={phoneContext.state.name} onChange={(e) => {
                        phoneContext.dispatch({'type':'name','payload': e?.target?.value})
                    }} />
                </div>
            
                <div className="form-group">
                    <label htmlFor="Phone">Phone</label>
                    <input type="text" id="Phone" name="Phone" value={phoneContext.state.phone} onChange={(e) => {
                        phoneContext.dispatch({'type':'phone','payload': e?.target?.value})
                    }}/>
                </div>
            
                <div className="action">
                    <button type="button" className="btn" onClick={() => {
                        phoneContext.dispatch({'type':'save', 'payload':{'name': phoneContext.state.name, 'phone':  phoneContext.state.phone}});
                    }}>
                    Save
                    </button>
                </div>
            </div>
  </div>
}

export default DetailComponent;
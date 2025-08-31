import useAppReducer from "../customHooks/useAppReducer";

const DetailComponent = () => {
    const [state, dispatch] = useAppReducer();
    
    return  <div className="detail">
                <div className="header">
                    <div className="body">New Contact</div>
                    <span></span>
            </div>
            <div>
                <div className="form-group">
                    <label htmlFor="Name">Name</label>
                    <input type="text" id="Name" name="Name" defaultValue="" onChange={(e) => {
                        dispatch({'type':'name','payload': e?.target?.value})
                    }} />
                </div>
            
                <div className="form-group">
                    <label htmlFor="Phone">Phone</label>
                    <input type="text" id="Phone" name="Phone" defaultValue="" onChange={(e) => {
                        dispatch({'type':'phone','payload': e?.target?.value})
                    }}/>
                </div>
            
                <div className="action">
                    <button type="button" className="btn" onClick={() => {
                        dispatch({'type':'save', 'payload':{'name': state.name, 'phone':  state.phone}});
                    }}>
                    Save
                    </button>
                </div>
            </div>
  </div>
}

export default DetailComponent;
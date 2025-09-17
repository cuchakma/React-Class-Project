const Header = () => {
  
    return (
      <header className="contacts-header">
        <div className="body">
          Contacts
        </div>
        <div className="right">
          <a
            href="#"
            className=""
            onClick={() => {
              window.location.reload();
            }}
          >
            Reload
          </a>
        </div>
      </header>
    );
  };
  
  export default Header;
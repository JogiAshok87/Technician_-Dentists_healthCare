import './Header.css';

const Header = ({ onLogout, userRole }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>OralVis Healthcare</h1>
        <div className="header-right">
          <span className="user-role">Logged in as: {userRole}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

import './Navbar.css';

function Navbar({ currentPage, onPageChange }) {
  const navItems = ['Dashboard', 'Upload', 'Chat', 'Reports'];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="navbar-logo">🛡️</span>
          <h1 className="navbar-title">FraudShield AI</h1>
          <p className="navbar-subtitle">GenAI-Powered Fraudulent APK Detection</p>
        </div>
        
        <ul className="navbar-menu">
          {navItems.map((item) => (
            <li key={item}>
              <button
                className={`navbar-link ${currentPage === item ? 'active' : ''}`}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

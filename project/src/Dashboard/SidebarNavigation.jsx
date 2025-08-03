import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SidebarNavigation.css';
import { Nav, Button } from 'react-bootstrap';

const SidebarNavigation = ({ onGetPaidClick }) => {
  const location = useLocation();

  return (
    <div className="sidebar d-flex flex-column align-items-start">
      <h4 className="text-white text-center py-3 w-100">TECH HUB GB</h4>
      <Nav className="flex-column w-100 px-2">
        <Nav.Item>
          <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : 'text-white'}`}>
            Dashboard
          </Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : 'text-white'}`}>
            Profile
          </Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/settings" className={`nav-link ${location.pathname === '/settings' ? 'active' : 'text-white'}`}>
            Settings
          </Link>
        </Nav.Item>
      </Nav>

      {/* Get Paid Button */}
      <div className="px-3 mt-auto pb-4 w-100">
        <Button variant="success" className="w-100" onClick={onGetPaidClick}>
          Get Paid Now
        </Button>
      </div>
    </div>
  );
};

export default SidebarNavigation;

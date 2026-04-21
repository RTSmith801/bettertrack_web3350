import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="appHeader">
      <div>
        <Link to="/" className="">
          Landing Page
        </Link>
      </div>

      <div>
        <Link to="/home" className="">
          Home Page
        </Link>
      </div>

      <div>
        <Link to="/login" className="">
          Sign In Page
        </Link>
      </div>

      <div>
        <Link to="/signup" className="">
          Create Account Page
        </Link>
      </div>
    </header>
  );
};

export default Header;

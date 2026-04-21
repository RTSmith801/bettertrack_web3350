import { Link } from "react-router-dom";
import Quotes from "../components/Quotes";

const LandingPage = () => {
  return (
    <div className="landing-page">
      <header>
        <h1>Welcome to BetterTrack</h1>
        <p>
          Your daily betterment companion — track progress, form habits, and
          stay motivated.
        </p>
      </header>

      {/* <div className="QOTD">
        <h2>Inspirational Quote Here</h2>
        <small>- A wise person</small>
      </div> */}

      <Quotes />

      <div className="auth-buttons">
        <Link to="/login" className="btn">
          Sign In
        </Link>
        <Link to="/signup" className="btn secondary">
          Create Account
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;

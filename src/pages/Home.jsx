import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to Job Portal</h1>

      <div style={{ marginTop: 20 }}>
        <Link to="/jobs">
          <button>View Jobs</button>
        </Link>

        <Link to="/login" style={{ marginLeft: 10 }}>
          <button>Login</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
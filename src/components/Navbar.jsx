import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/sign-in");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div>
        <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
        {token && <Link to="/team">Team</Link>}
      </div>

      <div>
        {!token && (
          <>
            <Link to="/sign-up" style={{ marginRight: "1rem" }}>Sign Up</Link>
            <Link to="/sign-in">Sign In</Link>
          </>
        )}
        {token && (
          <button onClick={handleLogout} style={{ padding: "0.3rem 0.6rem" }}>
            Log Out
          </button>
        )}
      </div>
    </nav>
  );
}


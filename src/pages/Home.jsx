import { Link } from "react-router-dom";
import bgImage from "../assets/pokemon-bg.jpg";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ textShadow: "2px 2px 4px #000" }}>
        Welcome to Pokémon Team Builder!
      </h1>
      <p style={{ textShadow: "1px 1px 2px #000" }}>
        Build your ultimate team of 6 Pokémon!
      </p>

      <div style={{ marginTop: "1.5rem" }}>
        <Link
          to="/sign-up"
          style={{
            marginRight: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#4CAF50",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            boxShadow: "1px 1px 3px #000",
          }}
        >
          Sign Up
        </Link>

        <Link
          to="/sign-in"
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#2196F3",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            boxShadow: "1px 1px 3px #000",
          }}
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}

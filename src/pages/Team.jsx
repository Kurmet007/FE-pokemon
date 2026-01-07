import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Team() {
  const [teams, setTeams] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [teamName, setTeamName] = useState("");
  const [pokemon, setPokemon] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");


  useEffect(() => {
    if (!token) return;

    const fetchTeams = async () => {
      try {
        const res = await fetch("https://be-pokemon.onrender.com/teams", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (Array.isArray(data)) setTeams(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTeams();
  }, [token]);


  const selectTeam = (team) => {
    setSelectedTeamId(team._id);
    setTeamName(team.teamName);
    setPokemon(team.pokemon);
    setMessage("");
    setError("");
  };

  const handleChange = (index, value) => {
    const newPokemon = [...pokemon];
    newPokemon[index] = value;
    setPokemon(newPokemon);
  };

  const handleSave = async () => {
    setMessage("");
    setError("");

    try {
      const res = await fetch("https://be-pokemon.onrender.com/teams", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ teamId: selectedTeamId, teamName, pokemon }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save team");
        return;
      }

      setMessage("Team saved successfully!");
      setTeams((prev) => {
        const exists = prev.find((t) => t._id === data._id);
        if (exists) return prev.map((t) => (t._id === data._id ? data : t));
        else return [...prev, data];
      });
      setSelectedTeamId(data._id);
    } catch (err) {
      setError("Network error");
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!selectedTeamId) return;
    const confirmDelete = window.confirm("Are you sure you want to delete this team?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`https://be-pokemon.onrender.com/teams/${selectedTeamId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete team");
        return;
      }

      setMessage("Team deleted successfully!");
      setTeams((prev) => prev.filter((t) => t._id !== selectedTeamId));
      setSelectedTeamId(null);
      setTeamName("");
      setPokemon(["", "", "", "", "", ""]);
    } catch (err) {
      setError("Network error");
      console.error(err);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("token");
    navigate("/sign-in");
  };

  if (!token) return <p>Please log in to view your teams.</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Your Pokémon Teams</h2>

     
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center", marginBottom: "2rem" }}>
        {teams.map((team) => (
          <div
            key={team._id}
            onClick={() => selectTeam(team)}
            style={{
              border: selectedTeamId === team._id ? "2px solid #2196F3" : "1px solid #ccc",
              borderRadius: "8px",
              padding: "0.5rem",
              width: "150px",
              cursor: "pointer",
              backgroundColor: "#f9f9f9",
              boxShadow: "1px 1px 3px rgba(0,0,0,0.2)",
            }}
          >
            <h4>{team.teamName}</h4>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
              {team.pokemon.map((p, i) => (
                <img
                  key={i}
                  src={
                    p
                      ? `https://img.pokemondb.net/sprites/home/normal/${p.toLowerCase()}.png`
                      : "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
                  }
                  alt={p || "?"}
                  style={{ width: "40px", height: "40px", margin: "2px" }}
                  onError={(e) => {
                    e.target.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder="Team Name"
          style={{ width: "250px", padding: "0.3rem", fontWeight: "bold" }}
        />
      </div>

      {pokemon.map((p, i) => (
        <div
          key={i}
          style={{ marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <img
            src={
              p
                ? `https://img.pokemondb.net/sprites/home/normal/${p.toLowerCase()}.png`
                : "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
            }
            alt={p || `Pokemon ${i + 1}`}
            style={{ width: "50px", height: "50px", marginRight: "10px" }}
            onError={(e) => {
              e.target.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
            }}
          />
          <input
            type="text"
            value={p}
            onChange={(e) => handleChange(i, e.target.value)}
            placeholder={`Pokémon ${i + 1}`}
            style={{ width: "200px", padding: "0.3rem" }}
          />
        </div>
      ))}

      <div style={{ marginTop: "1rem" }}>
        <button onClick={handleSave} style={{ padding: "0.5rem 1rem", marginRight: "1rem" }}>
          Save Team
        </button>
        <button onClick={handleDelete} style={{ padding: "0.5rem 1rem", backgroundColor: "#f44336", color: "white" }}>
          Delete Team
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={handleSignOut}
          style={{ padding: "0.5rem 1rem", backgroundColor: "#555", color: "white", border: "none", borderRadius: "4px" }}
        >
          Sign Out
        </button>
      </div>

      {message && <p style={{ color: "green", marginTop: "1rem" }}>{message}</p>}
      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}
    </div>
  );
}


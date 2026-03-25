import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const UserDetail = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        if (!res.ok) {
          throw new Error("User not found");
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return <div className="loader"></div>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>⚠ {error}</h2>
        <Link to="/">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="user-detail">
      <Link to="/" className="back-btn">← Back to Dashboard</Link>

      <div className="card">
        <h1>{user.name}</h1>
        <p className="username">@{user.username}</p>
      </div>

      <div className="grid">
        {/* Personal Info */}
        <div className="section">
          <h3>Personal Info</h3>
          <p><strong>Email:</strong> {user.email || "N/A"}</p>
          <p><strong>Phone:</strong> {user.phone || "N/A"}</p>
          <p>
            <strong>Website:</strong>{" "}
            <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </p>
        </div>

        {/* Address */}
        <div className="section">
          <h3>Address</h3>
          <p>{user.address?.street}, {user.address?.suite}</p>
          <p>{user.address?.city} - {user.address?.zipcode}</p>

          <div className="geo">
            <p><strong>Lat:</strong> {user.address?.geo?.lat || "N/A"}</p>
            <p><strong>Lng:</strong> {user.address?.geo?.lng || "N/A"}</p>
          </div>
        </div>

        {/* Company */}
        <div className="section">
          <h3>Company</h3>
          <p><strong>{user.company?.name}</strong></p>
          <p>"{user.company?.catchPhrase}"</p>
          <p>{user.company?.bs}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
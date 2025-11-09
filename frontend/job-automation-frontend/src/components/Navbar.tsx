import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout, Menu, Button } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { logout } from "../redux/authSlice";

const { Header } = Layout;

const Navbar: React.FC = () => {
  const { token, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        padding: "0 40px",
        height: 64,
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left Logo */}
      <div
        style={{
          fontWeight: 700,
          fontSize: 20,
          color: "#1677ff",
          cursor: "pointer",
        }}
        onClick={() => navigate("/dashboard")}
      >
        JobPilot 🚀
      </div>

      {/* Center Menu */}
      {token && (
        <Menu
          mode="horizontal"
          style={{
            borderBottom: "none",
            flex: 1,
            justifyContent: "center",
            fontWeight: 500,
          }}
          items={[
            { key: "dashboard", label: <Link to="/dashboard">Dashboard</Link> },
            {
              key: "subscription",
              label: <Link to="/subscription">Subscription</Link>,
            },
            { key: "profile", label: <Link to="/profile">Profile</Link> },
          ]}
        />
      )}

      {/* Right Section */}
      <div>
        {token ? (
          <>
            <span style={{ marginRight: 12 }}>
              Hi, <b>{user?.name || "User"}</b>
            </span>
            <Button onClick={handleLogout}>Logout</Button>
          </>
        ) : (
          <Link to="/">
            <Button type="primary">Login</Button>
          </Link>
        )}
      </div>
    </Header>
  );
};

export default Navbar;

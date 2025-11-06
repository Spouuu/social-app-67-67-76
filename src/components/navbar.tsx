import { Link } from "react-router-dom";
import { auth } from "../config/firebase";

export const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>My Blog</h1>
      <div className="nav-links">
        <Link to="/">Strona główna</Link><br></br>
        <Link to="/create-post">Nowy post</Link><br></br>
        <Link to="/login">Zaloguj</Link><br></br>
      </div>
      <div className="user-info">
        {auth.currentUser && (
          <>
            <p>{auth.currentUser.displayName}</p>
            <img
              src={auth.currentUser.photoURL || ""}
              alt="Profil"
              className="profile-pic"
            />
          </>
        )}
      </div>
    </nav>
  );
};

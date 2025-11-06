import { auth, provider } from "../config/firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      console.log(result);
      navigate("/");
    } catch (error) {
      console.error("Błąd logowania:", error);
    }
  };

  return (
    <div className="page login-page">
      <h2>🔐 Zaloguj się</h2>
      <p className="login-text">
        Aby kontynuować, zaloguj się przy użyciu swojego konta Google.
      </p>

      <button className="google-btn" onClick={signInWithGoogle}>
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google logo"
          className="google-icon"
        />
        Zaloguj przez Google
      </button>
    </div>
  );
};

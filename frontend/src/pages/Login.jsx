import useAuth from "../hooks/useAuth";

export default function Login() {
    const { login } = useAuth();

    return (
        <div style={{ textAlign: "center", marginTop: 80 }}>
            <h1>To-Do App</h1>
            <button onClick={login} style={{ padding: "10px 20px", fontSize: 18 }}>
                Connexion avec Google
            </button>
        </div>
    );
}

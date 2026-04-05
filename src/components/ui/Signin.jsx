import { useNavigate } from "react-router-dom";


export default function Signin() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // dummy validation
    navigate("/dashboard");
  };

  return (
    <div className="flex flex-col gap-4">
      <input placeholder="Email" className="border p-2 rounded" />
      <input placeholder="Password" type="password" className="border p-2 rounded" />

      <button
        onClick={handleLogin}
        className="bg-black text-white py-2 rounded"
      >
        Login
      </button>
    </div>
  );
}
import { Button } from "antd";
import { useContext } from "react";
import { UserContext } from "./context/UserContext";

function Login() {
  const { setUser } = useContext(UserContext);

  const handleLogin = () => {
    setUser({
      username: "abcxyz",
      email: "abcxyz@gmail.com",
    });
  };

  return (
    <div>
      <Button type="primary" onClick={handleLogin}>
        Login
      </Button>
    </div>
  );
}

export default Login;
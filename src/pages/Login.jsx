import { useEffect } from "react";
import LoginHeader from "../components/login/LoginHeader"
import LoginBody from './../components/login/LoginBody';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (localStorage.getItem("token") || sessionStorage.getItem("token")) {
      navigate("/");
    }
  }, [])
  return (
    <div className="min-h-screen flex flex-col px-2 py-3 sm:px-8 lg:px-10 font-body bg-background">
      <LoginHeader />
      <LoginBody />
    </div>
  )
}

export default Login
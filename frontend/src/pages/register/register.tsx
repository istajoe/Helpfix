import React from "react";
import RegisterForm from "./register_form";
import Navbar from "../../components/navbar";


const Register: React.FC = () => {
  return (
    <div className="register-container">
      <Navbar />
      <RegisterForm />
    </div>
  );
};

export default Register;

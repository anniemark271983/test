import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Login from "./Login";
import { useNavigate } from "react-router-dom";

const AuthWrapper = ({ children }) => {
  const [isUserAutheticated, setIsUserAuthenticated] = useState(false);

  const navigate = useNavigate();
  const user = useSelector((state) => state.users.users);
  console.log(user);
  useEffect(() => {
    const isUserAutheticatedStatus = user.some(
      (userObj) => userObj.isUserAuthenticated === true
    );
    
    setIsUserAuthenticated(isUserAutheticatedStatus);
  }, [isUserAutheticated]);
  console.log(isUserAutheticated);

  return isUserAutheticated ? (
    children
  ) : (
    <div>
      Please Login
      <button onClick={() => navigate("/login")}>Go to login</button>
    </div>
  );
};

export default AuthWrapper;

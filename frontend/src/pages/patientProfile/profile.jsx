import React from "react";
import { useContext } from "react";
import { ProjectContext } from "../../context/context";
import Navbar from "../../components/navBar/navBar";
import Footer from "../../components/footer/footer";
import Profile from "../../components/profile/UserProfile";

const UserProfile = () => {
  
  const {user,navigate} = useContext(ProjectContext) ;

  return (
    <>
    <Navbar/>
    <Profile/>
    <Footer/>
    </>
  );
};

export default UserProfile;

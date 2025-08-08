import Navbar from "../components/navbar/navbar";
import { useEffect, useState } from "react";
import { supabase } from "../client";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
      console.log(user);
    };

    fetchUser();
  }, []);

  return (
    <div>
      <Navbar></Navbar>
      Profile
      <p>current user: {user?.email}</p>
      <p>id: {user?.id}</p>
    </div>
  );
};

export default Profile;

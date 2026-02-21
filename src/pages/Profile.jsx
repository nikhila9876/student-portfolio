import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";

function Profile() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [photo, setPhoto] = useState("");


  useEffect(() => {

    const saved =
    JSON.parse(localStorage.getItem("profile"));

    if(saved){

      setName(saved.name || "");
      setEmail(saved.email || "");
      setCollege(saved.college || "");
      setPhoto(saved.photo || "");

    }

  },[]);


  const saveProfile = () => {

    localStorage.setItem("profile",

    JSON.stringify({

      name,
      email,
      college,
      photo

    }));

    alert("Profile Saved");

  };


  return(

    <div className="bg-gray-950 min-h-screen text-white">

      <Sidebar/>

      <div className="ml-64 p-10">


        <h1 className="text-3xl mb-6">

          Profile

        </h1>


        {photo &&

        <img

        src={photo}

        className="h-24 mb-4"

        />}


        <input

        type="file"

        onChange={(e)=>

        setPhoto(

        URL.createObjectURL(

        e.target.files[0]

        ))

        }

        />


        <input

        className="block p-2 mt-3 bg-gray-800"

        placeholder="Name"

        value={name}

        onChange={(e)=>

        setName(e.target.value)}

        />


        <input

        className="block p-2 mt-3 bg-gray-800"

        placeholder="Email"

        value={email}

        onChange={(e)=>

        setEmail(e.target.value)}

        />


        <input

        className="block p-2 mt-3 bg-gray-800"

        placeholder="College"

        value={college}

        onChange={(e)=>

        setCollege(e.target.value)}

        />


        <button

        onClick={saveProfile}

        className="bg-blue-600 px-4 py-2 mt-4"

        >

        Save

        </button>


      </div>

    </div>

  );

}

export default Profile;
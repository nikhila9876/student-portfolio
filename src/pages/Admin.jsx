import Sidebar from "../components/Sidebar";

import { useContext, useState } from "react";

import { ProjectContext } from "../context/ProjectContext";
import { AuthContext } from "../context/AuthContext";


function Admin() {

  const { projects, updateProject } =
    useContext(ProjectContext);

  const { user, logout } =
    useContext(AuthContext);


  const [feedbackText, setFeedbackText] =
    useState("");


  if (!user || user.role !== "admin") {

    return <h1>Access Denied</h1>;

  }


  return (

    <div className="bg-gray-950 min-h-screen text-white">

      <Sidebar />

      <div className="ml-64 p-10">

        <h1 className="text-3xl mb-6">

          Admin Panel

        </h1>


        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 mb-6"
        >
          Logout
        </button>


        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-gray-900 p-4 mb-4"
          >

            <h2>{project.title}</h2>


            <p>
              Status:
              {project.adminStatus}
            </p>


            {/* Feedback input */}

            <input

              placeholder="Enter feedback"

              className="bg-gray-800 p-2 mr-2"

              onChange={(e) =>
                setFeedbackText(e.target.value)
              }

            />


            <button

              onClick={() =>
                updateProject(index, {

                  adminStatus: "Approved",

                  feedback: feedbackText

                })
              }

              className="bg-green-500 px-3 mr-2"

            >

              Approve

            </button>


            <button

              onClick={() =>
                updateProject(index, {

                  adminStatus: "Rejected",

                  feedback: feedbackText

                })
              }

              className="bg-red-500 px-3"

            >

              Reject

            </button>


          </div>

        ))}

      </div>

    </div>

  );

}

export default Admin;
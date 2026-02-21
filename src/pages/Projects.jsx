import Sidebar from "../components/Sidebar";

import AddProjectModal
from "../components/AddProjectModal";

import { useState, useContext }
from "react";

import { ProjectContext }
from "../context/ProjectContext";

function Projects() {

  const {

    projects,
    addProject,
    deleteProject,
    editProject

  } = useContext(ProjectContext);


  const [showModal, setShowModal]
  = useState(false);

  const [editIndex, setEditIndex]
  = useState(null);

  const [search, setSearch]
  = useState("");

  const [filter, setFilter]
  = useState("All");


  return (

    <div className="bg-gray-950 min-h-screen text-white">

      <Sidebar />


      <div className="ml-64 p-10">


        {/* Search */}

        <input

          placeholder="Search Project"

          className="p-2 bg-gray-800 mr-3"

          onChange={(e)=>
          setSearch(e.target.value)}

        />


        {/* Filter */}

        <select

          className="p-2 bg-gray-800 mr-3"

          onChange={(e)=>
          setFilter(e.target.value)}

        >

          <option>All</option>

          <option>Completed</option>

          <option>In Progress</option>

        </select>



        {/* Add Button */}

        <button

          onClick={() => {

            setShowModal(true);

            setEditIndex(null);

          }}

          className="bg-blue-600 px-4 py-2"

        >

          Add Project

        </button>



        {/* Project List */}

        {projects

        .filter((project)=>

          project.title

          .toLowerCase()

          .includes(search.toLowerCase())

        )

        .filter((project)=>

          filter==="All"

          || project.status===filter

        )

        .map((project,index)=> (

          <div

            key={index}

            className="bg-gray-900 p-4 mt-4"

          >

            <h2>{project.title}</h2>

            <p>{project.tech}</p>

            <p>{project.status}</p>


            {/* Edit */}

            <button

              onClick={() => {

                setEditIndex(index);

                setShowModal(true);

              }}

              className="bg-yellow-500 px-3 mr-2"

            >

              Edit

            </button>


            {/* Delete */}

           <button

onClick={()=>{

if(window.confirm(
"Delete project?"))

deleteProject(index);

}}

className="bg-red-600 px-3"

>

Delete

</button>


          </div>

        ))}



      </div>



      {/* Modal */}

      {showModal && (

        <AddProjectModal

          closeModal={() =>
          setShowModal(false)}


          editData={

            editIndex!==null

            ? projects[editIndex]

            : null

          }


          addProject={(data)=>{

            if(editIndex!==null)

              editProject(editIndex,data)

            else

              addProject(data)

          }}

        />

      )}


    </div>

  );

}

export default Projects;
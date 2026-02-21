import Sidebar from "../components/Sidebar";
import { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";

function Portfolio() {

  const { projects } = useContext(ProjectContext);

  return (

    <div className="bg-gray-950 min-h-screen">

      <Sidebar />

      <div className="ml-64 p-10 text-white">

        {/* Profile */}

        <div className="bg-gray-900 p-6 rounded mb-8">

          <h1 className="text-3xl font-bold">
            Nikhila Manikonda
          </h1>

          <p className="text-gray-400">
            Full Stack Developer
          </p>

        </div>


        {/* Projects */}

        <h2 className="text-2xl mb-4">
          My Projects
        </h2>


        <div className="grid grid-cols-3 gap-6">

          {projects.map((project, index) => (

            <div key={index} className="bg-gray-900 p-6 rounded">


              {/* ✅ Image */}

              {project.image && (

                <img
                  src={project.image}
                  className="h-40 w-full object-cover rounded mb-3"
                />

              )}


              {/* Title */}

              <h2 className="text-xl font-bold">
                {project.title}
              </h2>


              {/* Tech */}

              <p className="text-gray-400">
                {project.tech}
              </p>


              {/* Status */}

              <p className="text-blue-400">
                {project.status}
              </p>


              {/* ✅ Progress Bar */}

              <div className="w-full bg-gray-700 rounded mt-3">

                <div
                  className="bg-blue-500 p-1 rounded"
                  style={{
                    width: (project.progress || 0) + "%"
                  }}
                >
                </div>

              </div>


              {/* Progress % */}

              <p className="text-sm mt-1">
                {project.progress || 0}%
              </p>


            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default Portfolio;
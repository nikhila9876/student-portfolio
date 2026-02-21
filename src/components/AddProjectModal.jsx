import { useState, useEffect } from "react";

function AddProjectModal({

  closeModal,
  addProject,
  editData

}) {

  const [title, setTitle] = useState("");
  const [tech, setTech] = useState("");
  const [description, setDescription] = useState("");
  const [github, setGithub] = useState("");
  const [status, setStatus] = useState("In Progress");
  const [progress, setProgress] = useState(0);
  const [image, setImage] = useState("");


  // for edit autofill

  useEffect(() => {

    if (editData) {

      setTitle(editData.title || "");
      setTech(editData.tech || "");
      setDescription(editData.description || "");
      setGithub(editData.github || "");
      setStatus(editData.status || "In Progress");
      setProgress(editData.progress || 0);
      setImage(editData.image || "");

    }

  }, [editData]);


  const handleSubmit = () => {

    addProject({

      title,
      tech,
      description,
      github,
      status,
      progress,
      image

    });

    closeModal();

  };


  return (

    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">


      <div className="bg-gray-900 p-6 text-white w-96">


        <h2 className="text-xl mb-3">

          {editData ? "Edit" : "Add"} Project

        </h2>


        {/* Title */}

        <input

          placeholder="Title"

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={title}

          onChange={(e) =>
            setTitle(e.target.value)
          }

        />


        {/* Tech */}

        <input

          placeholder="Tech Stack"

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={tech}

          onChange={(e) =>
            setTech(e.target.value)
          }

        />


        {/* Description */}

        <textarea

          placeholder="Description"

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={description}

          onChange={(e) =>
            setDescription(e.target.value)
          }

        />


        {/* GitHub */}

        <input

          placeholder="GitHub Link"

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={github}

          onChange={(e) =>
            setGithub(e.target.value)
          }

        />


        {/* Progress */}

        <input

          type="number"

          placeholder="Progress %"

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={progress}

          onChange={(e) =>
            setProgress(e.target.value)
          }

        />


        {/* Status */}

        <select

          className="block p-2 mb-2 bg-gray-800 w-full"

          value={status}

          onChange={(e) =>
            setStatus(e.target.value)
          }

        >

          <option>In Progress</option>

          <option>Completed</option>

        </select>


        {/* Image */}

        <input

          type="file"

          className="block p-2 mb-2 w-full"

          onChange={(e) =>
            setImage(
              URL.createObjectURL(
                e.target.files[0]
              )
            )
          }

        />


        {/* Buttons */}

        <button

          onClick={handleSubmit}

          className="bg-green-500 px-3 py-1 mr-2"

        >

          Save

        </button>


        <button

          onClick={closeModal}

          className="bg-red-500 px-3 py-1"

        >

          Cancel

        </button>


      </div>

    </div>

  );

}

export default AddProjectModal;
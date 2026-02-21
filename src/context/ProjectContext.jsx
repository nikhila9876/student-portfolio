import { createContext, useState, useEffect } from "react";

export const ProjectContext = createContext();

export function ProjectProvider({ children }) {

  const [projects, setProjects] = useState(() => {

    const saved = localStorage.getItem("projects");

    return saved ? JSON.parse(saved) : [];

  });


  useEffect(() => {

    localStorage.setItem(
      "projects",
      JSON.stringify(projects)
    );

  }, [projects]);


  // CREATE
  const addProject = (project) => {

    setProjects([...projects, project]);

  };


  // DELETE
  const deleteProject = (index) => {

    const updated =
      projects.filter((_, i) => i !== index);

    setProjects(updated);

  };


  // UPDATE
  const editProject = (index, updatedProject) => {

    const updated = [...projects];

    updated[index] = updatedProject;

    setProjects(updated);

  };


  return (

    <ProjectContext.Provider

      value={{

        projects,
        addProject,
        deleteProject,
        editProject

      }}

    >

      {children}

    </ProjectContext.Provider>

  );

}
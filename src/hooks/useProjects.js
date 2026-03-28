import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { createEmptyProject, MAX_PROJECTS } from '../utils/constants';

export const useProjects = () => {
  const [projects, setProjects] = useLocalStorage('brandforge_projects', []);
  const [trash, setTrash] = useLocalStorage('brandforge_trash', []);
  const [currentId, setCurrentId] = useLocalStorage('brandforge_current', null);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    if (currentId) {
      const found = projects.find(p => p.id === currentId);
      if (found) setCurrentProject(found);
      else if (projects.length > 0) setCurrentProject(projects[0]);
      else setCurrentProject(createEmptyProject());
    } else if (projects.length > 0) {
      setCurrentProject(projects[0]);
      setCurrentId(projects[0].id);
    } else {
      setCurrentProject(createEmptyProject());
    }
  }, [projects, currentId, setCurrentId]);

  const saveProject = useCallback((project) => {
    const updatedProjects = projects.map(p => p.id === project.id ? project : p);
    if (!projects.find(p => p.id === project.id)) {
      updatedProjects.push(project);
    }
    setProjects(updatedProjects);
    setCurrentId(project.id);
    return true;
  }, [projects, setProjects, setCurrentId]);

  const createProject = useCallback(() => {
    if (projects.length >= MAX_PROJECTS) return null;
    const newProject = { ...createEmptyProject(), id: Date.now().toString() };
    setProjects([...projects, newProject]);
    setCurrentId(newProject.id);
    return newProject;
  }, [projects, setProjects, setCurrentId]);

  const deleteProject = useCallback((id) => {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    setTrash([...trash, { ...project, deletedAt: new Date().toISOString() }]);
    setProjects(projects.filter(p => p.id !== id));
    if (currentId === id && projects.length > 1) {
      const next = projects.find(p => p.id !== id);
      if (next) setCurrentId(next.id);
    }
  }, [projects, trash, setProjects, setTrash, currentId, setCurrentId]);

  const restoreProject = useCallback((project) => {
    setProjects([...projects, { ...project, deletedAt: null }]);
    setTrash(trash.filter(t => t.id !== project.id));
  }, [projects, trash, setProjects, setTrash]);

  const duplicateProject = useCallback((project) => {
    if (projects.length >= MAX_PROJECTS) return null;
    const duplicated = { ...project, id: Date.now().toString(), name: `${project.name} (Copy)` };
    setProjects([...projects, duplicated]);
    return duplicated;
  }, [projects, setProjects]);

  return {
    projects,
    trash,
    currentProject,
    setCurrentProject: (project) => {
      setCurrentProject(project);
      setCurrentId(project.id);
      saveProject(project);
    },
    saveProject,
    createProject,
    deleteProject,
    restoreProject,
    duplicateProject
  };
};
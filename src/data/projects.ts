import catalogue from './projects.json';
import type { Project } from '../types/content';
export const projects = catalogue as Project[];
export const categories = ['All projects', ...new Set(projects.map((project) => project.category))];

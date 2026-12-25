import { notFound } from '@tanstack/react-router'
import { findProject } from '../data/projects.ts'

export function loadProject({ params }: { params: { project: string } }) {
    const project = findProject(params.project)
    if (!project) throw notFound()
    return project.id
}

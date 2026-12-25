import { createFileRoute, notFound } from '@tanstack/react-router'
import { findProject } from '../data/projects.ts'
import { projectHead } from '../lib/pageHead.ts'
import ProjectPage from '../pages/ProjectPage.tsx'

export const Route = createFileRoute('/pl/projects/$project')({
    loader: ({ params }) => {
        const project = findProject(params.project)
        if (!project) throw notFound()
        return project.id
    },
    head: ({ loaderData }) => (loaderData ? projectHead('pl', loaderData) : {}),
    component: function Project() {
        return <ProjectPage id={Route.useLoaderData()} />
    },
})

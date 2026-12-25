import { createFileRoute } from '@tanstack/react-router'
import { projectHead } from '../lib/pageHead.ts'
import ProjectPage from '../pages/ProjectPage.tsx'
import { loadProject } from './loadProject.ts'

export const Route = createFileRoute('/pl/projects/$project')({
    loader: loadProject,
    head: ({ loaderData }) => (loaderData ? projectHead('pl', loaderData) : {}),
    component: function Project() {
        return <ProjectPage id={Route.useLoaderData()} />
    },
})

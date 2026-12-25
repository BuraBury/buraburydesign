import LoopingVideo from '../components/LoopingVideo.tsx'
import { galleries, type ProjectId } from '../data/projects.ts'
import { useTexts } from '../hooks/useTexts.ts'

const shapes = {
    tall: 'aspect-5/6',
    wide: 'aspect-8/5 sm:col-span-2',
    banner: 'aspect-21/10 sm:col-span-2',
    strip: 'aspect-10/3 sm:col-span-2',
}

export default function ProjectGallery<Id extends ProjectId>({ id }: { id: Id }) {
    const labels = useTexts().projects.items[id].gallery

    return (
        <div className="grid grid-flow-dense gap-y-3 sm:grid-cols-2">
            {galleries[id].map(({ id: item, src, shape = 'tall', isVideo, isOnRight }, index) => {
                const isFirst = index === 0
                const className = `rising ${shapes[shape]} ${isOnRight ? 'sm:col-start-2' : ''}`
                return isVideo ? (
                    <LoopingVideo key={item} src={src} label={labels[item]} className={className} />
                ) : (
                    <img
                        key={item}
                        src={src}
                        alt={labels[item]}
                        loading={isFirst ? 'eager' : 'lazy'}
                        fetchPriority={isFirst ? 'high' : 'auto'}
                        className={`w-full object-cover ${className}`}
                    />
                )
            })}
        </div>
    )
}

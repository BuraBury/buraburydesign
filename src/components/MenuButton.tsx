type Props = { label: string; onClick: () => void }

export default function MenuButton({ label, onClick }: Props) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="menu-button -mr-2.5 grid size-11 cursor-pointer place-items-center"
        >
            <svg
                aria-hidden="true"
                width="26"
                height="12"
                viewBox="0 0 26 12"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="overflow-visible"
            >
                <path d="M1 1h24" className="translate-y-[calc(min(var(--plus)*2,1)*5px)]" />
                <path
                    d="M1 11h24"
                    className="origin-center translate-y-[calc(min(var(--plus)*2,1)*-5px)] rotate-[calc(max(var(--plus)*2-1,0)*90deg)] [transform-box:fill-box]"
                />
            </svg>
        </button>
    )
}

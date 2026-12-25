const isLinkWithinPage = (target: EventTarget | null) =>
    target instanceof Element && target.closest('a[href^="#"]') !== null

/** Only clicks scroll smoothly, so that going back never glides down the whole page. */
export function scrollSmoothlyOnClicks() {
    const { dataset } = document.documentElement
    addEventListener('click', ({ target }) => {
        if (isLinkWithinPage(target)) dataset.scrollsSmoothly = ''
    })
    addEventListener('pagehide', () => delete dataset.scrollsSmoothly)
}

const singleLetterAndSpace = /(?<=^|[\s(„“])(\p{L}) /gu

export function bindSingleLetters<Value>(value: Value): Value
export function bindSingleLetters(value: unknown): unknown {
    if (typeof value === 'string') return value.replace(singleLetterAndSpace, '$1\u00a0')
    if (Array.isArray(value)) return value.map((item) => bindSingleLetters(item))
    if (typeof value !== 'object' || value === null) return value
    return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, bindSingleLetters(item)]),
    )
}

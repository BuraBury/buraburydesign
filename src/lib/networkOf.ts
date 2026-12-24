const groupsInAddress = 8
const groupsInNetwork = 4

const splitGroups = (part = '') => part.split(':').filter(Boolean)

// One IPv6 connection owns a whole network of addresses, named by the first half.
export function networkOf(ip: string) {
    if (!ip.includes(':')) return ip

    const [start, end] = ip.split('::').map(splitGroups)
    const missing = groupsInAddress - start.length - (end?.length ?? 0)
    const groups = [...start, ...Array<string>(missing).fill('0'), ...(end ?? [])]
    return groups.slice(0, groupsInNetwork).join(':')
}

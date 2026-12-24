import { expect, it } from 'vitest'
import { networkOf } from './networkOf.ts'

it.each([
    ['192.0.2.1', '192.0.2.1'],
    ['unknown', 'unknown'],
    ['2001:db8:1:2:3:4:5:6', '2001:db8:1:2'],
    ['2001:db8:1:2::6', '2001:db8:1:2'],
    ['2001:db8::6', '2001:db8:0:0'],
    ['2001:db8::', '2001:db8:0:0'],
    ['::1', '0:0:0:0'],
])('names the network of %s', (ip, network) => {
    expect(networkOf(ip)).toBe(network)
})

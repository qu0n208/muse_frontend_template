import { describe, expect, it } from 'vitest'

import { formatDate, formatNumber } from './format'

describe('format helpers', () => {
  it('formats numbers with grouping', () => {
    expect(formatNumber(1234567)).toBe('1,234,567')
  })
  it('formats dates', () => {
    expect(formatDate('2026-12-20T00:00:00.000Z')).toContain('2026')
  })
})

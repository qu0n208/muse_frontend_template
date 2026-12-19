import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from './button'

afterEach(() => {
  cleanup()
})

describe('Button', () => {
  it('renders and handles clicks', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>保存</Button>)

    fireEvent.click(screen.getByRole('button', { name: '保存' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('applies variant classes', () => {
    render(<Button variant="destructive">削除</Button>)

    expect(
      screen
        .getByRole('button', { name: '削除' })
        .className.includes('bg-destructive'),
    ).toBe(true)
  })
})

import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Navbar } from '@/components/common/Navbar'

const renderNavbar = () =>
  render(
    <ThemeProvider>
      <Navbar />
      <main>Page content</main>
    </ThemeProvider>
  )

describe('Navbar', () => {
  it('starts with the mobile menu closed', () => {
    renderNavbar()

    const menuButton = screen.getByRole('button', { name: /open menu/i })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('mobile-menu')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
  })

  it('opens the mobile menu on click and exposes it to assistive tech', async () => {
    const user = userEvent.setup()
    renderNavbar()

    await user.click(screen.getByRole('button', { name: /open menu/i }))

    expect(
      screen.getByRole('button', { name: /close menu/i })
    ).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('mobile-menu')).toHaveAttribute(
      'aria-hidden',
      'false'
    )
  })

  it('makes the page behind the open mobile menu inert', async () => {
    const user = userEvent.setup()
    renderNavbar()
    const main = screen.getByRole('main')

    await user.click(screen.getByRole('button', { name: /open menu/i }))
    expect(main).toHaveAttribute('inert')

    await user.click(screen.getByRole('button', { name: /close menu/i }))
    expect(main).not.toHaveAttribute('inert')
  })

  it('closes the mobile menu on Escape and returns focus to the menu button', async () => {
    const user = userEvent.setup()
    renderNavbar()

    await user.click(screen.getByRole('button', { name: /open menu/i }))
    await user.keyboard('{Escape}')

    const menuButton = screen.getByRole('button', { name: /open menu/i })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveFocus()
  })
})

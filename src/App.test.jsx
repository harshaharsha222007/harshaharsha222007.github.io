import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Portfolio Application Tests', () => {

  it('TC01 - Should display the Home section', () => {
    render(<App />)
    expect(screen.getByText("WELCOME TO MY PORTFOLIO")).toBeInTheDocument()
  })

  it('TC02 - Should display the About section', () => {
    render(<App />)
    expect(screen.getByText('About Me')).toBeInTheDocument()
  })

  it('TC03 - Should display the Skills section', () => {
    render(<App />)
    expect(screen.getByText('Technical Skills')).toBeInTheDocument()
  })

  it('TC04 - Should display GitHub Actions', () => {
    render(<App />)
    expect(screen.getByText('GitHub Actions')).toBeInTheDocument()
  })

  it('TC05 - Should display the Workflow section', () => {
    render(<App />)
    expect(screen.getByText('GitHub Actions & Workflow Automation')).toBeInTheDocument()
  })

  it('TC06 - Should display the Projects section', () => {
    render(<App />)
    expect(screen.getByText('My Projects')).toBeInTheDocument()
  })

  it('TC07 - Should display the Contact section', () => {
    render(<App />)
    expect(screen.getByText('Contact Me')).toBeInTheDocument()
  })

})
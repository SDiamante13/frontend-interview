import { render, screen } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { server } from './mocks/server'
import App from './App'

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

test('displays countries from the API', async () => {
  render(<App />)

  expect(await screen.findByText('Canada')).toBeInTheDocument()
})

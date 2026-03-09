import type { Preview } from '@storybook/react-vite'
import React, { useEffect } from 'react'
import '../src/index.css'

const ThemeDecorator = (Story: React.ComponentType, context: { globals: { theme?: string } }) => {
  const theme = context.globals.theme || 'light'

  useEffect(() => {
    const html = document.documentElement
    if (theme === 'dark') {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="bg-background text-foreground p-4">
      <Story />
    </div>
  )
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
    layout: 'centered',
    options: {
      storySort: {
        order: ['Design System', '*'],
      },
    },
  },
  decorators: [ThemeDecorator],
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
}

export default preview

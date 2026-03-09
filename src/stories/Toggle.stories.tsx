import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bold, Italic } from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'

const meta: Meta<typeof Toggle> = {
  title: 'Inputs/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'The visual style of the toggle',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the toggle',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the toggle is disabled',
    },
    pressed: {
      control: 'boolean',
      description: 'Whether the toggle is pressed',
    },
  },
  args: {
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof Toggle>

export const Default: Story = {
  args: {
    'aria-label': 'Toggle bold',
  },
  render: (args) => (
    <Toggle {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    'aria-label': 'Toggle italic',
  },
  render: (args) => (
    <Toggle {...args}>
      <Italic className="h-4 w-4" />
    </Toggle>
  ),
}

export const WithText: Story = {
  args: {
    'aria-label': 'Toggle italic',
  },
  render: (args) => (
    <Toggle {...args}>
      <Italic className="h-4 w-4" />
      Italic
    </Toggle>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    'aria-label': 'Toggle bold',
  },
  render: (args) => (
    <Toggle {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
}

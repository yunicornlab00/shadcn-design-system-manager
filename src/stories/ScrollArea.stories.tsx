import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

const meta: Meta = {
  title: 'Layout/ScrollArea',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj

const tags = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`)

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-[200px] w-[250px] rounded-md border p-4">
      <h4 className="mb-4 text-sm font-medium leading-none">Items</h4>
      {tags.map((tag) => (
        <div key={tag}>
          <div className="text-sm">{tag}</div>
          <Separator className="my-2" />
        </div>
      ))}
    </ScrollArea>
  ),
}

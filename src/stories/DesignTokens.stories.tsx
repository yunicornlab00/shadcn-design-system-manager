import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'

const LIGHT_DEFAULTS: Record<string, string> = {
  '--background': '0 0% 100%',
  '--foreground': '222.2 84% 4.9%',
  '--primary': '222.2 47.4% 11.2%',
  '--primary-foreground': '210 40% 98%',
  '--secondary': '210 40% 96.1%',
  '--secondary-foreground': '222.2 47.4% 11.2%',
  '--muted': '210 40% 96.1%',
  '--muted-foreground': '215.4 16.3% 46.9%',
  '--accent': '210 40% 96.1%',
  '--accent-foreground': '222.2 47.4% 11.2%',
  '--destructive': '0 84.2% 60.2%',
  '--destructive-foreground': '210 40% 98%',
  '--border': '214.3 31.8% 91.4%',
  '--input': '214.3 31.8% 91.4%',
  '--ring': '222.2 84% 4.9%',
  '--radius': '0.5rem',
  '--card': '0 0% 100%',
  '--card-foreground': '222.2 84% 4.9%',
  '--popover': '0 0% 100%',
  '--popover-foreground': '222.2 84% 4.9%',
  '--chart-1': '12 76% 61%',
  '--chart-2': '173 58% 39%',
  '--chart-3': '197 37% 24%',
  '--chart-4': '43 74% 66%',
  '--chart-5': '27 87% 67%',
  '--sidebar-background': '0 0% 98%',
  '--sidebar-foreground': '240 5.3% 26.1%',
  '--sidebar-primary': '240 5.9% 10%',
  '--sidebar-primary-foreground': '0 0% 98%',
  '--sidebar-accent': '240 4.8% 95.9%',
  '--sidebar-accent-foreground': '240 5.9% 10%',
  '--sidebar-border': '220 13% 91%',
  '--sidebar-ring': '217.2 91.2% 59.8%',
}

const TOKEN_GROUPS = [
  {
    label: 'Colors',
    tokens: [
      { name: '--background', label: 'Background', isColor: true },
      { name: '--foreground', label: 'Foreground', isColor: true },
      { name: '--primary', label: 'Primary', isColor: true },
      { name: '--primary-foreground', label: 'Primary Foreground', isColor: true },
      { name: '--secondary', label: 'Secondary', isColor: true },
      { name: '--secondary-foreground', label: 'Secondary Foreground', isColor: true },
      { name: '--muted', label: 'Muted', isColor: true },
      { name: '--muted-foreground', label: 'Muted Foreground', isColor: true },
      { name: '--accent', label: 'Accent', isColor: true },
      { name: '--accent-foreground', label: 'Accent Foreground', isColor: true },
      { name: '--destructive', label: 'Destructive', isColor: true },
      { name: '--destructive-foreground', label: 'Destructive Foreground', isColor: true },
      { name: '--border', label: 'Border', isColor: true },
      { name: '--input', label: 'Input', isColor: true },
      { name: '--ring', label: 'Ring', isColor: true },
    ],
  },
  {
    label: 'Card & Popover',
    tokens: [
      { name: '--card', label: 'Card', isColor: true },
      { name: '--card-foreground', label: 'Card Foreground', isColor: true },
      { name: '--popover', label: 'Popover', isColor: true },
      { name: '--popover-foreground', label: 'Popover Foreground', isColor: true },
    ],
  },
  {
    label: 'Chart',
    tokens: [
      { name: '--chart-1', label: 'Chart 1', isColor: true },
      { name: '--chart-2', label: 'Chart 2', isColor: true },
      { name: '--chart-3', label: 'Chart 3', isColor: true },
      { name: '--chart-4', label: 'Chart 4', isColor: true },
      { name: '--chart-5', label: 'Chart 5', isColor: true },
    ],
  },
  {
    label: 'Sidebar',
    tokens: [
      { name: '--sidebar-background', label: 'Sidebar Background', isColor: true },
      { name: '--sidebar-foreground', label: 'Sidebar Foreground', isColor: true },
      { name: '--sidebar-primary', label: 'Sidebar Primary', isColor: true },
      { name: '--sidebar-primary-foreground', label: 'Sidebar Primary Foreground', isColor: true },
      { name: '--sidebar-accent', label: 'Sidebar Accent', isColor: true },
      { name: '--sidebar-accent-foreground', label: 'Sidebar Accent Foreground', isColor: true },
      { name: '--sidebar-border', label: 'Sidebar Border', isColor: true },
      { name: '--sidebar-ring', label: 'Sidebar Ring', isColor: true },
    ],
  },
  {
    label: 'Shape',
    tokens: [
      { name: '--radius', label: 'Border Radius', isColor: false },
    ],
  },
]

function hslToHex(hsl: string): string {
  try {
    const parts = hsl.trim().split(/\s+/)
    if (parts.length !== 3) return '#000000'
    const h = parseFloat(parts[0])
    const s = parseFloat(parts[1]) / 100
    const l = parseFloat(parts[2]) / 100
    const a = s * Math.min(l, 1 - l)
    const f = (n: number) => {
      const k = (n + h / 30) % 12
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
      return Math.round(255 * color).toString(16).padStart(2, '0')
    }
    return `#${f(0)}${f(8)}${f(4)}`
  } catch {
    return '#000000'
  }
}

function hexToHsl(hex: string): string {
  try {
    const r = parseInt(hex.slice(1, 3), 16) / 255
    const g = parseInt(hex.slice(3, 5), 16) / 255
    const b = parseInt(hex.slice(5, 7), 16) / 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    let h = 0, s = 0
    const l = (max + min) / 2
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
        case g: h = ((b - r) / d + 2) / 6; break
        case b: h = ((r - g) / d + 4) / 6; break
      }
    }
    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
  } catch {
    return '0 0% 0%'
  }
}

function applyToRoot(name: string, value: string) {
  document.documentElement.style.setProperty(name, value)
}

function resetRoot() {
  Object.keys(LIGHT_DEFAULTS).forEach((name) => {
    document.documentElement.style.removeProperty(name)
  })
}

function TokenRow({ name, label, isColor, value, onChange }: {
  name: string
  label: string
  isColor: boolean
  value: string
  onChange: (name: string, value: string) => void
}) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border last:border-0">
      {isColor && (
        <div
          className="w-8 h-8 rounded border border-border shrink-0"
          style={{ background: `hsl(${value})` }}
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-mono text-muted-foreground">{name}</div>
        <div className="text-sm font-medium">{label}</div>
      </div>
      <div className="flex items-center gap-2">
        {isColor && (
          <input
            type="color"
            value={hslToHex(value)}
            onChange={(e) => onChange(name, hexToHsl(e.target.value))}
            className="w-8 h-8 rounded cursor-pointer border border-border"
            title="Pick color"
          />
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          className="w-48 text-xs font-mono px-2 py-1 rounded border border-border bg-background text-foreground"
        />
      </div>
    </div>
  )
}

function DesignTokensEditor() {
  const [values, setValues] = useState<Record<string, string>>({ ...LIGHT_DEFAULTS })

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    applyToRoot(name, value)
  }

  const handleReset = () => {
    resetRoot()
    setValues({ ...LIGHT_DEFAULTS })
  }

  return (
    <div className="max-w-2xl mx-auto font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Design Tokens</h1>
          <p className="text-sm text-muted-foreground mt-1">
            값을 변경하면 모든 스토리에 즉시 반영됩니다.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="text-sm px-3 py-1.5 rounded border border-border hover:bg-accent transition-colors"
        >
          Reset
        </button>
      </div>

      {TOKEN_GROUPS.map((group) => (
        <div key={group.label} className="mb-8">
          <h2 className="text-base font-semibold mb-3 text-foreground">{group.label}</h2>
          <div className="rounded-lg border border-border px-4">
            {group.tokens.map((token) => (
              <TokenRow
                key={token.name}
                name={token.name}
                label={token.label}
                isColor={token.isColor}
                value={values[token.name] ?? ''}
                onChange={handleChange}
              />
            ))}
          </div>
        </div>
      ))}

      <div className="mb-8">
        <h2 className="text-base font-semibold mb-3 text-foreground">Preview</h2>
        <div className="rounded-lg border border-border p-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium" style={{ borderRadius: 'var(--radius)' }}>
            Primary
          </button>
          <button className="px-4 py-2 bg-secondary text-secondary-foreground text-sm font-medium" style={{ borderRadius: 'var(--radius)' }}>
            Secondary
          </button>
          <button className="px-4 py-2 bg-destructive text-destructive-foreground text-sm font-medium" style={{ borderRadius: 'var(--radius)' }}>
            Destructive
          </button>
          <button className="px-4 py-2 bg-muted text-muted-foreground text-sm font-medium" style={{ borderRadius: 'var(--radius)' }}>
            Muted
          </button>
          <div className="px-4 py-2 border border-border bg-card text-card-foreground text-sm" style={{ borderRadius: 'var(--radius)' }}>
            Card
          </div>
        </div>
      </div>
    </div>
  )
}

const meta: Meta = {
  title: 'Design System/Tokens',
  parameters: {
    layout: 'padded',
  },
}
export default meta

type Story = StoryObj
export const Editor: Story = {
  render: () => <DesignTokensEditor />,
}

figma.showUI(__html__, { width: 460, height: 760, themeColors: true })

const PLUGIN_BUILD = '2026-03-13-03'

const DEFAULT_TOKENS = {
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
  '--popover-foreground': '222.2 84% 4.9%'
}

let currentTokenMap = Object.assign({}, DEFAULT_TOKENS)

function normalizeTokenName(tokenName) {
  return tokenName.replace(/^--/, '').replace(/-/g, '/')
}

function isHslTriplet(value) {
  return /^\d+(\.\d+)?\s+\d+(\.\d+)?%\s+\d+(\.\d+)?%$/.test(String(value || '').trim())
}

function isHexColor(value) {
  return /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(String(value || '').trim())
}

function hslToRgb(hslString) {
  const parts = String(hslString || '').trim().split(/\s+/)
  if (parts.length !== 3) {
    return { r: 0, g: 0, b: 0 }
  }

  const h = Number.parseFloat(parts[0])
  const s = Number.parseFloat(parts[1]) / 100
  const l = Number.parseFloat(parts[2]) / 100
  const a = s * Math.min(l, 1 - l)
  const f = function (n) {
    const k = (n + h / 30) % 12
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
  }

  return { r: f(0), g: f(8), b: f(4) }
}

function hexToRgb(hex) {
  const raw = String(hex || '').trim()
  const normalized = raw.length === 4
    ? '#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3]
    : raw

  const r = Number.parseInt(normalized.slice(1, 3), 16) / 255
  const g = Number.parseInt(normalized.slice(3, 5), 16) / 255
  const b = Number.parseInt(normalized.slice(5, 7), 16) / 255
  return { r, g, b }
}

function tokenColor(tokens, tokenName, fallback) {
  const value = tokens[tokenName] || fallback
  if (isHexColor(value)) return hexToRgb(value)
  if (isHslTriplet(value)) return hslToRgb(value)
  return hslToRgb(fallback)
}

function tokenNumber(tokens, tokenName, fallback) {
  const value = String(tokens[tokenName] || '')
  const m = /^-?\d+(\.\d+)?/.exec(value.trim())
  if (!m) return fallback
  return Number.parseFloat(m[0])
}

function decodeBase64ToBytes(base64) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  const clean = String(base64 || '').replace(/=+$/g, '')
  const bytes = []
  let buffer = 0
  let bits = 0

  for (let i = 0; i < clean.length; i += 1) {
    const v = alphabet.indexOf(clean[i])
    if (v < 0) throw new Error('invalid base64 character')
    buffer = (buffer << 6) | v
    bits += 6

    while (bits >= 8) {
      bits -= 8
      bytes.push((buffer >> bits) & 255)
    }
  }

  return Uint8Array.from(bytes)
}

function decodeBytesToUtf8(bytes) {
  if (typeof TextDecoder !== 'undefined') {
    return new TextDecoder().decode(bytes)
  }

  let escaped = ''
  for (let i = 0; i < bytes.length; i += 1) {
    escaped += '%' + bytes[i].toString(16).padStart(2, '0')
  }
  return decodeURIComponent(escaped)
}

function parseTokenMap(rawText, format) {
  if (format === 'css') {
    const result = {}
    const matches = String(rawText || '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)
    for (const match of matches) {
      result[match[1]] = match[2].trim()
    }
    return result
  }

  const parsed = JSON.parse(String(rawText || '{}'))
  const candidate = parsed && typeof parsed === 'object' && parsed.tokens
    ? parsed.tokens
    : parsed

  const result = {}
  for (const entry of Object.entries(candidate || {})) {
    const key = entry[0]
    const value = entry[1]
    if (key.startsWith('--') && typeof value === 'string') {
      result[key] = value
    }
  }
  return result
}

function parseSyncTokenMap(rawInput) {
  let text = String(rawInput || '').trim()
  if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) {
    text = text.slice(1, -1).trim()
  }

  if (!text) throw new Error('Sync URL을 입력하세요.')
  if (text.startsWith('{')) return parseTokenMap(text, 'json')

  let payload = text
  const markerIndex = text.indexOf('syncTokens=')
  if (markerIndex >= 0) {
    payload = text.slice(markerIndex + 'syncTokens='.length)
  }

  const ampIndex = payload.indexOf('&')
  if (ampIndex >= 0) payload = payload.slice(0, ampIndex)

  payload = payload.replace(/^['"]+|['"]+$/g, '').replace(/\s/g, '')
  if (!payload) throw new Error('Sync URL에 syncTokens 값이 없습니다.')

  let normalized = payload
  try { normalized = decodeURIComponent(normalized) } catch (error) {}
  try { normalized = decodeURIComponent(normalized) } catch (error) {}
  normalized = normalized.replace(/-/g, '+').replace(/_/g, '/')

  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
  const bytes = decodeBase64ToBytes(padded)
  const json = decodeBytesToUtf8(bytes)
  return parseTokenMap(json, 'json')
}

async function getLocalVariableCollectionsCompat() {
  if (!figma.variables) return []
  if (typeof figma.variables.getLocalVariableCollectionsAsync === 'function') {
    return await figma.variables.getLocalVariableCollectionsAsync()
  }
  if (typeof figma.variables.getLocalVariableCollections === 'function') {
    return figma.variables.getLocalVariableCollections()
  }
  return []
}

async function getLocalVariablesCompat() {
  if (!figma.variables) return []
  if (typeof figma.variables.getLocalVariablesAsync === 'function') {
    return await figma.variables.getLocalVariablesAsync()
  }
  if (typeof figma.variables.getLocalVariables === 'function') {
    return figma.variables.getLocalVariables()
  }
  return []
}

async function getOrCreateCollection(name) {
  const collections = await getLocalVariableCollectionsCompat()
  const existing = collections.find(function (c) { return c.name === name })
  if (existing) return existing

  if (!figma.variables || typeof figma.variables.createVariableCollection !== 'function') {
    throw new Error('현재 환경에서 Variables API를 사용할 수 없습니다.')
  }

  return figma.variables.createVariableCollection(name)
}

async function createOrUpdateVariable(collection, modeId, tokenName, tokenValue) {
  const variableName = normalizeTokenName(tokenName)
  const localVariables = await getLocalVariablesCompat()
  const existing = localVariables.find(function (v) {
    return v.variableCollectionId === collection.id && v.name === variableName
  })

  if (isHslTriplet(tokenValue) || isHexColor(tokenValue)) {
    const colorValue = isHexColor(tokenValue) ? hexToRgb(tokenValue) : hslToRgb(tokenValue)
    const variable = existing && existing.resolvedType === 'COLOR'
      ? existing
      : figma.variables.createVariable(variableName, collection, 'COLOR')
    variable.setValueForMode(modeId, colorValue)
    return
  }

  const num = tokenNumber({ tmp: tokenValue }, 'tmp', Number.NaN)
  if (!Number.isNaN(num)) {
    const variable = existing && existing.resolvedType === 'FLOAT'
      ? existing
      : figma.variables.createVariable(variableName, collection, 'FLOAT')
    variable.setValueForMode(modeId, num)
    return
  }

  const variable = existing && existing.resolvedType === 'STRING'
    ? existing
    : figma.variables.createVariable(variableName, collection, 'STRING')
  variable.setValueForMode(modeId, tokenValue)
}

async function applyTokensToVariables(tokenMap) {
  const merged = Object.assign({}, DEFAULT_TOKENS, tokenMap)
  const collection = await getOrCreateCollection('Shadcn Design Tokens')
  const modeId = collection.modes[0].modeId

  const entries = Object.entries(merged)
  for (let i = 0; i < entries.length; i += 1) {
    const name = entries[i][0]
    const value = entries[i][1]
    await createOrUpdateVariable(collection, modeId, name, value)
  }

  currentTokenMap = merged
  return merged
}

async function loadInter(style) {
  try {
    await figma.loadFontAsync({ family: 'Inter', style })
    return style
  } catch (error) {
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' })
    return 'Regular'
  }
}

async function makeText(content, color, fontSize, style) {
  const resolvedStyle = await loadInter(style)
  const text = figma.createText()
  text.fontName = { family: 'Inter', style: resolvedStyle }
  text.characters = content
  text.fontSize = fontSize
  text.fills = [{ type: 'SOLID', color }]
  text.textAutoResize = 'WIDTH_AND_HEIGHT'
  return text
}

function applyStroke(node, color, weight) {
  node.strokes = [{ type: 'SOLID', color }]
  node.strokeWeight = weight
}

async function createButtonVariant(tokens, name, variant, x, y) {
  const c = figma.createComponent()
  c.name = 'Button/' + name
  c.layoutMode = 'HORIZONTAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'AUTO'
  c.paddingLeft = 16
  c.paddingRight = 16
  c.paddingTop = 10
  c.paddingBottom = 10
  c.cornerRadius = tokenNumber(tokens, '--radius', 8)

  let bg = tokenColor(tokens, '--primary', DEFAULT_TOKENS['--primary'])
  let fg = tokenColor(tokens, '--primary-foreground', DEFAULT_TOKENS['--primary-foreground'])

  if (variant === 'secondary') {
    bg = tokenColor(tokens, '--secondary', DEFAULT_TOKENS['--secondary'])
    fg = tokenColor(tokens, '--secondary-foreground', DEFAULT_TOKENS['--secondary-foreground'])
  } else if (variant === 'destructive') {
    bg = tokenColor(tokens, '--destructive', DEFAULT_TOKENS['--destructive'])
    fg = tokenColor(tokens, '--destructive-foreground', DEFAULT_TOKENS['--destructive-foreground'])
  } else if (variant === 'outline') {
    bg = tokenColor(tokens, '--background', DEFAULT_TOKENS['--background'])
    fg = tokenColor(tokens, '--foreground', DEFAULT_TOKENS['--foreground'])
    applyStroke(c, tokenColor(tokens, '--border', DEFAULT_TOKENS['--border']), 1)
  } else if (variant === 'ghost') {
    bg = tokenColor(tokens, '--accent', DEFAULT_TOKENS['--accent'])
    fg = tokenColor(tokens, '--accent-foreground', DEFAULT_TOKENS['--accent-foreground'])
  }

  c.fills = [{ type: 'SOLID', color: bg }]
  const label = await makeText(name, fg, 14, 'Medium')
  c.appendChild(label)
  c.x = x
  c.y = y
  return c
}

async function createBadgeVariant(tokens, name, variant, x, y) {
  const c = figma.createComponent()
  c.name = 'Badge/' + name
  c.layoutMode = 'HORIZONTAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'AUTO'
  c.paddingLeft = 10
  c.paddingRight = 10
  c.paddingTop = 4
  c.paddingBottom = 4
  c.cornerRadius = 999

  let bg = tokenColor(tokens, '--primary', DEFAULT_TOKENS['--primary'])
  let fg = tokenColor(tokens, '--primary-foreground', DEFAULT_TOKENS['--primary-foreground'])

  if (variant === 'secondary') {
    bg = tokenColor(tokens, '--secondary', DEFAULT_TOKENS['--secondary'])
    fg = tokenColor(tokens, '--secondary-foreground', DEFAULT_TOKENS['--secondary-foreground'])
  } else if (variant === 'destructive') {
    bg = tokenColor(tokens, '--destructive', DEFAULT_TOKENS['--destructive'])
    fg = tokenColor(tokens, '--destructive-foreground', DEFAULT_TOKENS['--destructive-foreground'])
  } else if (variant === 'outline') {
    bg = tokenColor(tokens, '--background', DEFAULT_TOKENS['--background'])
    fg = tokenColor(tokens, '--foreground', DEFAULT_TOKENS['--foreground'])
    applyStroke(c, tokenColor(tokens, '--border', DEFAULT_TOKENS['--border']), 1)
  }

  c.fills = [{ type: 'SOLID', color: bg }]
  const label = await makeText(name, fg, 12, 'Medium')
  c.appendChild(label)
  c.x = x
  c.y = y
  return c
}

async function createInputLike(tokens, name, placeholder, multiline, x, y) {
  const c = figma.createComponent()
  c.name = name
  c.layoutMode = 'HORIZONTAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'FIXED'
  c.resize(280, multiline ? 92 : 40)
  c.paddingLeft = 12
  c.paddingRight = 12
  c.paddingTop = 10
  c.paddingBottom = 10
  c.cornerRadius = tokenNumber(tokens, '--radius', 8)
  c.itemSpacing = 8
  c.fills = [{ type: 'SOLID', color: tokenColor(tokens, '--background', DEFAULT_TOKENS['--background']) }]
  applyStroke(c, tokenColor(tokens, '--input', DEFAULT_TOKENS['--input']), 1)

  const text = await makeText(
    placeholder,
    tokenColor(tokens, '--muted-foreground', DEFAULT_TOKENS['--muted-foreground']),
    14,
    'Regular'
  )
  c.appendChild(text)
  c.x = x
  c.y = y
  return c
}

async function createCardVariant(tokens, name, x, y) {
  const c = figma.createComponent()
  c.name = 'Card/' + name
  c.layoutMode = 'VERTICAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'FIXED'
  c.resize(320, 180)
  c.paddingLeft = 16
  c.paddingRight = 16
  c.paddingTop = 16
  c.paddingBottom = 16
  c.itemSpacing = 8
  c.cornerRadius = tokenNumber(tokens, '--radius', 8)
  c.fills = [{ type: 'SOLID', color: tokenColor(tokens, '--card', DEFAULT_TOKENS['--card']) }]
  applyStroke(c, tokenColor(tokens, '--border', DEFAULT_TOKENS['--border']), 1)

  const title = await makeText(
    'Card Title',
    tokenColor(tokens, '--card-foreground', DEFAULT_TOKENS['--card-foreground']),
    16,
    'Bold'
  )
  const desc = await makeText(
    'Description aligned with synced tokens.',
    tokenColor(tokens, '--muted-foreground', DEFAULT_TOKENS['--muted-foreground']),
    13,
    'Regular'
  )
  c.appendChild(title)
  c.appendChild(desc)
  c.x = x
  c.y = y
  return c
}

async function createAlertVariant(tokens, name, x, y) {
  const c = figma.createComponent()
  c.name = 'Alert/' + name
  c.layoutMode = 'VERTICAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'FIXED'
  c.resize(320, 110)
  c.paddingLeft = 14
  c.paddingRight = 14
  c.paddingTop = 12
  c.paddingBottom = 12
  c.itemSpacing = 6
  c.cornerRadius = tokenNumber(tokens, '--radius', 8)
  c.fills = [{ type: 'SOLID', color: tokenColor(tokens, '--background', DEFAULT_TOKENS['--background']) }]

  if (name === 'Destructive') {
    applyStroke(c, tokenColor(tokens, '--destructive', DEFAULT_TOKENS['--destructive']), 1)
  } else {
    applyStroke(c, tokenColor(tokens, '--border', DEFAULT_TOKENS['--border']), 1)
  }

  const titleColor = name === 'Destructive'
    ? tokenColor(tokens, '--destructive', DEFAULT_TOKENS['--destructive'])
    : tokenColor(tokens, '--foreground', DEFAULT_TOKENS['--foreground'])

  const title = await makeText(name + ' Alert', titleColor, 14, 'Bold')
  const body = await makeText(
    'This component inherits synced token colors.',
    tokenColor(tokens, '--muted-foreground', DEFAULT_TOKENS['--muted-foreground']),
    12,
    'Regular'
  )

  c.appendChild(title)
  c.appendChild(body)
  c.x = x
  c.y = y
  return c
}

async function createColorChip(tokens, tokenName, x, y) {
  const c = figma.createComponent()
  c.name = 'Token/' + tokenName.replace(/^--/, '')
  c.layoutMode = 'HORIZONTAL'
  c.counterAxisSizingMode = 'AUTO'
  c.primaryAxisSizingMode = 'AUTO'
  c.paddingLeft = 10
  c.paddingRight = 10
  c.paddingTop = 8
  c.paddingBottom = 8
  c.cornerRadius = tokenNumber(tokens, '--radius', 8)
  c.itemSpacing = 8

  const bg = tokenColor(tokens, tokenName, DEFAULT_TOKENS['--background'])
  c.fills = [{ type: 'SOLID', color: bg }]
  applyStroke(c, tokenColor(tokens, '--border', DEFAULT_TOKENS['--border']), 1)

  const label = await makeText(tokenName, tokenColor(tokens, '--foreground', DEFAULT_TOKENS['--foreground']), 11, 'Regular')
  c.appendChild(label)
  c.x = x
  c.y = y
  return c
}

async function createComponentKit(tokens, selected) {
  const created = []
  const startX = figma.viewport.center.x - 560
  const startY = figma.viewport.center.y - 220
  const colWidth = 300
  const rowHeight = 120
  let index = 0

  function nextPos() {
    const col = index % 4
    const row = Math.floor(index / 4)
    index += 1
    return { x: startX + (col * colWidth), y: startY + (row * rowHeight) }
  }

  if (selected.button) {
    created.push(await createButtonVariant(tokens, 'Primary', 'primary', nextPos().x, nextPos().y))
    created.push(await createButtonVariant(tokens, 'Secondary', 'secondary', nextPos().x, nextPos().y))
    created.push(await createButtonVariant(tokens, 'Destructive', 'destructive', nextPos().x, nextPos().y))
    created.push(await createButtonVariant(tokens, 'Outline', 'outline', nextPos().x, nextPos().y))
    created.push(await createButtonVariant(tokens, 'Ghost', 'ghost', nextPos().x, nextPos().y))
  }

  if (selected.badge) {
    created.push(await createBadgeVariant(tokens, 'Default', 'default', nextPos().x, nextPos().y))
    created.push(await createBadgeVariant(tokens, 'Secondary', 'secondary', nextPos().x, nextPos().y))
    created.push(await createBadgeVariant(tokens, 'Destructive', 'destructive', nextPos().x, nextPos().y))
    created.push(await createBadgeVariant(tokens, 'Outline', 'outline', nextPos().x, nextPos().y))
  }

  if (selected.input) {
    created.push(await createInputLike(tokens, 'Input/Default', 'Type here...', false, nextPos().x, nextPos().y))
    created.push(await createInputLike(tokens, 'Input/Search', 'Search...', false, nextPos().x, nextPos().y))
    created.push(await createInputLike(tokens, 'Textarea/Default', 'Write something...', true, nextPos().x, nextPos().y))
  }

  if (selected.card) {
    created.push(await createCardVariant(tokens, 'Default', nextPos().x, nextPos().y))
    created.push(await createAlertVariant(tokens, 'Default', nextPos().x, nextPos().y))
    created.push(await createAlertVariant(tokens, 'Destructive', nextPos().x, nextPos().y))
    created.push(await createColorChip(tokens, '--primary', nextPos().x, nextPos().y))
    created.push(await createColorChip(tokens, '--secondary', nextPos().x, nextPos().y))
    created.push(await createColorChip(tokens, '--destructive', nextPos().x, nextPos().y))
  }

  if (created.length === 0) {
    throw new Error('최소 1개 체크박스를 선택하세요.')
  }

  for (let i = 0; i < created.length; i += 1) {
    figma.currentPage.appendChild(created[i])
  }

  figma.currentPage.selection = created
  figma.viewport.scrollAndZoomIntoView(created)
  return created.length
}

async function createSingleComponent(tokens, key) {
  const selected = { button: false, badge: false, input: false, card: false }
  if (key === 'button') selected.button = true
  if (key === 'badge') selected.badge = true
  if (key === 'input') selected.input = true
  if (key === 'card') selected.card = true
  const count = await createComponentKit(tokens, selected)
  return { name: key, count }
}

figma.ui.onmessage = async (message) => {
  try {
    if (message.type === 'ping') {
      figma.ui.postMessage({ type: 'pong', build: PLUGIN_BUILD })
      return
    }

    if (message.type === 'apply-sync-url') {
      const tokenMap = parseSyncTokenMap(message.syncInput || '')
      const merged = await applyTokensToVariables(tokenMap)
      figma.notify('Sync URL 반영 완료 (' + Object.keys(merged).length + ' tokens)')
      figma.ui.postMessage({
        type: 'sync-applied',
        status: 'success',
        tokenMap: merged,
        build: PLUGIN_BUILD
      })
      return
    }

    if (message.type === 'apply-tokens' || message.type === 'apply-token-map') {
      const tokenMap = message.type === 'apply-token-map'
        ? (message.tokenMap || {})
        : parseTokenMap(message.rawText || '', message.format || 'json')

      const merged = await applyTokensToVariables(tokenMap)
      figma.notify('토큰 ' + Object.keys(merged).length + '개 반영 완료')
      figma.ui.postMessage({
        type: 'result',
        status: 'success',
        message: '토큰 ' + Object.keys(merged).length + '개 반영 완료',
        build: PLUGIN_BUILD
      })
      return
    }

    if (message.type === 'create-components') {
      const incoming = message.tokenMap && Object.keys(message.tokenMap).length > 0
        ? Object.assign({}, DEFAULT_TOKENS, message.tokenMap)
        : currentTokenMap
      const count = await createComponentKit(incoming, message.selected || {})
      figma.notify('컴포넌트 ' + count + '개 생성 완료')
      figma.ui.postMessage({
        type: 'result',
        status: 'success',
        message: '컴포넌트 ' + count + '개 생성 완료',
        build: PLUGIN_BUILD
      })
      return
    }

    if (message.type === 'create-single-component') {
      const incoming = message.tokenMap && Object.keys(message.tokenMap).length > 0
        ? Object.assign({}, DEFAULT_TOKENS, message.tokenMap)
        : currentTokenMap
      const out = await createSingleComponent(incoming, message.componentKey)
      figma.notify(out.name + ' 그룹 생성 완료 (' + out.count + ')')
      figma.ui.postMessage({
        type: 'result',
        status: 'success',
        message: out.name + ' 그룹 생성 완료 (' + out.count + ')',
        build: PLUGIN_BUILD
      })
      return
    }

    if (message.type === 'close') {
      figma.closePlugin()
      return
    }

    figma.ui.postMessage({
      type: 'result',
      status: 'error',
      message: '지원하지 않는 메시지 타입: ' + String(message.type),
      build: PLUGIN_BUILD
    })
  } catch (error) {
    const messageText = error && error.message ? error.message : '처리 중 오류가 발생했습니다.'
    figma.notify(messageText, { error: true })
    figma.ui.postMessage({
      type: 'result',
      status: 'error',
      message: messageText,
      build: PLUGIN_BUILD
    })
  }
}

figma.ui.postMessage({
  type: 'result',
  status: 'success',
  message: '플러그인 준비 완료 (' + PLUGIN_BUILD + ')',
  build: PLUGIN_BUILD
})

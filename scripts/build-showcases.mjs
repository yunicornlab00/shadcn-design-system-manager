import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const siteDir = resolve(root, 'site')

function run(cmd, args) {
  const result = spawnSync(cmd, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

rmSync(siteDir, { recursive: true, force: true })
mkdirSync(siteDir, { recursive: true })

run('npm', ['run', 'build-storybook', '--', '-o', 'site/storybook'])
run('npm', ['run', 'build-ladle', '--', '--outDir', 'site/ladle', '--base', '/ladle/'])

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Design System Docs</title>
    <style>
      body { font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 40px; background: #f8fafc; color: #0f172a; }
      .wrap { max-width: 720px; margin: 0 auto; }
      h1 { font-size: 28px; margin: 0 0 8px; }
      p { color: #475569; margin: 0 0 20px; }
      .links { display: grid; gap: 12px; }
      a { display: block; text-decoration: none; border: 1px solid #e2e8f0; background: #fff; border-radius: 10px; padding: 14px 16px; color: #0f172a; font-weight: 600; }
      a:hover { background: #f1f5f9; }
      small { display: block; color: #64748b; font-weight: 500; margin-top: 4px; }
    </style>
  </head>
  <body>
    <main class="wrap">
      <h1>Design System Docs</h1>
      <p>Select the viewer you want to open.</p>
      <div class="links">
        <a href="/storybook/">Storybook<small>/storybook</small></a>
        <a href="/ladle/">Ladle<small>/ladle</small></a>
      </div>
    </main>
  </body>
</html>
`

writeFileSync(resolve(siteDir, 'index.html'), indexHtml, 'utf8')
console.log('Built multi-doc site at ./site')

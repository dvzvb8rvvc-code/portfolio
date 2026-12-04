// Экспорт конфига бизнеса из демо (src/sites/bot/configs.js) в JSON для настоящего бота.
// usage: node tools/bot/export_config.mjs <slug> [<slug> ...]   (или --all)
import { writeFileSync, mkdirSync } from 'fs'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'
const here = dirname(fileURLToPath(import.meta.url))
const { configs } = await import(resolve(here, '../../src/sites/bot/configs.js'))
const args = process.argv.slice(2)
const slugs = args[0] === '--all' ? Object.keys(configs) : args
if (!slugs.length) { console.error('usage: node tools/bot/export_config.mjs <slug>|--all'); process.exit(1) }
mkdirSync(resolve(here, 'businesses'), { recursive: true })
for (const s of slugs) {
  if (!configs[s]) { console.error('нет конфига', s); continue }
  writeFileSync(resolve(here, 'businesses', s + '.json'), JSON.stringify(configs[s], null, 2) + '\n')
  console.log('ok', s)
}

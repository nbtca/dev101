// Checks the self-introduction files in members/ and explains problems in Chinese.
// Usage: node scripts/check.mjs [file ...]   (no files: every file in members/)
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { basename, join, resolve } from "node:path"
import process from "node:process"

const root = resolve(import.meta.dirname, "..")
const REQUIRED = ["name", "github", "major", "joined"]

function check(file) {
  const problems = []
  const name = basename(file)
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}\.md$/.test(name)) {
    problems.push(`文件名要用你的 GitHub 用户名，例如 members/octocat.md，现在是 ${name}。`)
  }
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n")
  const m = text.match(/^---\n([\s\S]*?)\n---(\n|$)/)
  if (!m) return [...problems, "文件开头要有两行 ---，中间写 name、github、major、joined 四项，照 README 里的模板写。"]

  const fields = Object.fromEntries(
    m[1].split("\n").map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean)
      .map(([, k, v]) => [k, v.trim().replace(/^(['"])(.*)\1$/, "$2")]),
  )
  for (const key of REQUIRED) if (!fields[key]) problems.push(`元信息缺少 ${key}。`)
  if (fields.github && name.toLowerCase() !== `${fields.github.toLowerCase()}.md`) {
    problems.push(`github 写的是 ${fields.github}，和文件名 ${name} 对不上。`)
  }
  if (fields.joined && !/^\d{4}-(0[1-9]|1[0-2])$/.test(fields.joined)) {
    problems.push(`joined 要写成 2026-09 这样的年份和月份，现在是 ${fields.joined}。`)
  }

  const body = text.slice(m[0].length).trim()
  if ([...body.replace(/!\[[^\]]*\]\([^)]*\)/g, "")].length < 20) problems.push("正文太短，至少用一两句话介绍自己。")
  for (const [, alt, src] of body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
    if (!alt.trim()) problems.push(`图片 ${src} 缺少说明文字，写成 ![这张图展示了什么](${src})。`)
    if (!/^https:\/\//.test(src)) problems.push(`图片 ${src} 要用 https:// 开头的网址，这个仓库不收图片文件。`)
  }
  return problems
}

const args = process.argv.slice(2)
const dir = join(root, "members")
const files = args.length ? args.map((f) => resolve(f)) : readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => join(dir, f))
let failed = 0
for (const file of files.filter((f) => existsSync(f))) {
  const problems = check(file)
  if (!problems.length) continue
  failed++
  const rel = file.slice(root.length + 1)
  console.log(`\n${rel}`)
  for (const p of problems) {
    console.log(`  - ${p}`)
    if (process.env.GITHUB_ACTIONS) console.log(`::error file=${rel}::${p}`)
  }
}
console.log(failed ? `\n${failed} 个文件需要修改。改好后提交到同一个分支，PR 会自动更新。` : `检查了 ${files.length} 个文件，没有发现问题。`)
process.exit(failed ? 1 : 0)

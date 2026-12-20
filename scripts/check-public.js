#!/usr/bin/env node
/*
 * Public-content guard.
 *
 * Fails when a banned term appears in committed files, in the build output
 * or in a commit message. The list of banned terms is private and lives
 * outside git, in private/banned-terms.txt. See docs/adr/0003.
 *
 * Usage:
 *   node scripts/check-public.js            committed files + public/ (if built)
 *   node scripts/check-public.js --source   committed files only (pre-commit)
 *   node scripts/check-public.js --build    public/ only (after a build)
 *   node scripts/check-public.js --file F   one file (commit-msg)
 */
const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const ROOT = path.join(__dirname, '..')
const LIST = path.join(ROOT, 'private', 'banned-terms.txt')
const SEPARATORS = '[\\s\\-./()\\u00a0]*'

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Files that hold third-party code, not the site's own words.
const THIRD_PARTY = /(^|\/)(package-lock\.json|yarn\.lock)$|\.map$|^public\/.*\.(js|css)$/

/*
 * List format, one entry per line:
 *   some term          upper and lower case are the same
 *   phone: 791234567   the digits, also when written with spaces or dashes
 *   [everywhere]       the terms below are checked in every file (default)
 *   [content]          the terms below are everyday words. They are checked
 *                      in the site's own files and in the built HTML, but
 *                      not in third-party code (lock files, bundles, maps).
 *   # comment
 */
function parseTerms(text) {
  const terms = []
  let scope = 'everywhere'

  text.split('\n').forEach((rawLine, index) => {
    const raw = rawLine.trim()
    const section = raw.match(/^\[(everywhere|content)\]$/i)

    if (section) {
      scope = section[1].toLowerCase()
    }

    if (!raw || raw.startsWith('#') || section) {
      return
    }

    const phone = raw.match(/^phone:\s*(.+)$/i)
    const value = phone ? phone[1].replace(/\D/g, '') : raw
    const source = phone
      ? value
          .split('')
          .map(escapeRegExp)
          .join(SEPARATORS)
      : escapeRegExp(value)

    terms.push({
      line: index + 1,
      scope,
      // Never print a banned term in full: logs get copied around.
      label: `${value.slice(0, 1)}… (${value.length} characters)`,
      pattern: new RegExp(source, 'giu'),
    })
  })

  return terms
}

function findMatches(text, terms) {
  const matches = []

  terms.forEach(term => {
    term.pattern.lastIndex = 0
    let match

    while ((match = term.pattern.exec(text)) !== null) {
      const lineNumber = text.slice(0, match.index).split('\n').length
      matches.push({ term, lineNumber })

      if (match[0] === '') {
        term.pattern.lastIndex += 1
      }
    }
  })

  return matches
}

function git(args) {
  const result = spawnSync('git', args, {
    cwd: ROOT,
    encoding: 'buffer',
    maxBuffer: 256 * 1024 * 1024,
  })

  if (result.status !== 0) {
    throw new Error(`git ${args[0]} failed: ${result.stderr}`)
  }

  return result.stdout
}

// The files as git will commit them: names and content come from the index.
function readSourceFiles() {
  return git(['ls-files', '--cached', '-z'])
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
    .map(file => ({
      file,
      read: () => git(['show', `:${file}`]).toString('utf8'),
    }))
}

function readDirectory(directory) {
  const files = []
  const walk = current => {
    fs.readdirSync(current, { withFileTypes: true }).forEach(entry => {
      const full = path.join(current, entry.name)

      if (entry.isDirectory()) {
        walk(full)
      } else if (entry.isFile()) {
        files.push({
          file: path.relative(ROOT, full),
          read: () => fs.readFileSync(full).toString('utf8'),
        })
      }
    })
  }

  walk(directory)

  return files
}

function termsFor(file, terms) {
  return THIRD_PARTY.test(file)
    ? terms.filter(term => term.scope === 'everywhere')
    : terms
}

function check(files, terms) {
  const problems = []

  files.forEach(({ file, read }) => {
    const active = termsFor(file, terms)

    findMatches(file, active).forEach(({ term }) =>
      problems.push({ where: `${file} (file name)`, term })
    )
    findMatches(read(), active).forEach(({ term, lineNumber }) =>
      problems.push({ where: `${file}:${lineNumber}`, term })
    )
  })

  return problems
}

function main(args) {
  if (!fs.existsSync(LIST)) {
    if (
      process.env.NETLIFY ||
      process.env.CI ||
      process.env.CHECK_PUBLIC_SKIP
    ) {
      console.log('check:public skipped: no private list of banned terms here.')
      return 0
    }

    console.error(
      [
        'check:public: private/banned-terms.txt is missing.',
        'This check must run on the machine that has the private list.',
        'To skip it once, set CHECK_PUBLIC_SKIP=1.',
      ].join('\n')
    )

    return 1
  }

  const terms = parseTerms(fs.readFileSync(LIST, 'utf8'))
  const publicDir = path.join(ROOT, 'public')
  const fileIndex = args.indexOf('--file')
  let files = []

  if (fileIndex !== -1) {
    const target = args[fileIndex + 1]
    files = [{ file: 'message', read: () => fs.readFileSync(target, 'utf8') }]
  } else {
    if (!args.includes('--build')) {
      files = files.concat(readSourceFiles())
    }

    if (!args.includes('--source') && fs.existsSync(publicDir)) {
      files = files.concat(readDirectory(publicDir))
    }
  }

  const problems = check(files, terms)

  if (problems.length === 0) {
    console.log(
      `check:public passed: ${files.length} files, ${terms.length} banned terms.`
    )

    return 0
  }

  console.error(`check:public FAILED: ${problems.length} banned term(s) found.`)
  problems.forEach(({ where, term }) =>
    console.error(
      `  ${where}  ->  term on line ${term.line} of the private list: ${term.label}`
    )
  )

  return 1
}

if (require.main === module) {
  process.exit(main(process.argv.slice(2)))
}

module.exports = { findMatches, parseTerms, termsFor }

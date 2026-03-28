const fs = require('fs')
const postcss = require('postcss')
const tailwindPostcss = require('@tailwindcss/postcss')
const autoprefixer = require('autoprefixer')

async function build() {
  try {
    const css = fs.readFileSync('src/Index.css', 'utf8')
    const result = await postcss([tailwindPostcss('./tailwind.config.cjs'), autoprefixer]).process(css, {
      from: 'src/Index.css'
    })
    fs.writeFileSync('/tmp/tw-test.css', result.css, 'utf8')
    console.log('Wrote /tmp/tw-test.css (', result.css.length, 'bytes)')
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

build()

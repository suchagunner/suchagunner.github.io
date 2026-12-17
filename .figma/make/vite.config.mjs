import { fileURLToPath } from 'node:url'

const deployOutput = fileURLToPath(new URL('../../dist/', import.meta.url))

export default {
  appType: 'mpa',
  publicDir: false,
  server: {
    watch: { ignored: [`${deployOutput}**`] },
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.figma/**', '**/.npmrc', `${deployOutput}**`],
    },
  },
}

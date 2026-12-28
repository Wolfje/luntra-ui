import { Diff } from 'luntra-ui/diff'

const before = {
  name: 'acme-website',
  region: 'eu-west',
  replicas: 2,
  port: 3000,
  domains: ['acme.com', 'www.acme.com'],
  cache: { enabled: false, minutes: 10 },
  owner: 'platform',
  tier: 'standard',
}

const after = {
  name: 'acme-website',
  region: 'eu-west',
  replicas: 4,
  port: 3000,
  domains: ['acme.com', 'www.acme.com', 'shop.acme.com'],
  cache: { enabled: true, minutes: 10 },
  owner: 'platform',
  tier: 'standard',
}

const DiffBasicExample = () => <Diff title="deployment.json" before={before} after={after} />

export default DiffBasicExample

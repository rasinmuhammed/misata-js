const { generate, parse, isHealthy } = require('./index.js')

async function main() {
    console.log('Testing misata-js...')

    const healthy = await isHealthy()
    console.log('API healthy:', healthy)
    if (!healthy) { console.error('API unreachable — is the HF Space running?'); process.exit(1) }

    const schema = await parse('A SaaS company with users and subscriptions', { rows: 10 })
    console.log('Tables:', schema.tables.map(t => t.name))

    const result = await generate('An ecommerce store with customers and orders', { rows: 20, seed: 42 })
    console.log('Row counts:', result.meta.row_counts)
    console.log('First order:', result.tables.orders?.[0])

    console.log('All tests passed.')
}

main().catch(err => { console.error(err); process.exit(1) })
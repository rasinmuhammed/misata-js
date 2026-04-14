'use strict'

const DEFAULT_BASE_URL = 'https://rasinmuhammed-misata-api.hf.space'

/**
 * Generate synthetic multi-table data from a plain-English story.
 *
 * @param {string} story  - Plain-English description ("A SaaS company with 5k users")
 * @param {object} [opts]
 * @param {number} [opts.rows=500]   - Row count for the primary table (max 5 000)
 * @param {number} [opts.seed]       - Random seed for reproducibility
 * @param {string} [opts.baseUrl]    - Override the API base URL (for self-hosting)
 * @returns {Promise<GenerateResult>}
 */
async function generate(story, opts = {}) {
  const { rows = 500, seed = null, baseUrl = DEFAULT_BASE_URL } = opts
  const res = await fetch(`${baseUrl}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story, rows, seed }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Misata API error (${res.status}): ${err}`)
  }
  return res.json()
}

/**
 * Parse a story into a schema without generating data.
 *
 * @param {string} story
 * @param {object} [opts]
 * @param {number} [opts.rows=500]
 * @param {string} [opts.baseUrl]
 * @returns {Promise<ParseResult>}
 */
async function parse(story, opts = {}) {
  const { rows = 500, baseUrl = DEFAULT_BASE_URL } = opts
  const res = await fetch(`${baseUrl}/parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ story, rows }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Misata API error (${res.status}): ${err}`)
  }
  return res.json()
}

/**
 * Check if the Misata API is reachable.
 * @param {string} [baseUrl]
 * @returns {Promise<boolean>}
 */
async function isHealthy(baseUrl = DEFAULT_BASE_URL) {
  try {
    const res = await fetch(`${baseUrl}/health`)
    return res.ok
  } catch {
    return false
  }
}

module.exports = { generate, parse, isHealthy }
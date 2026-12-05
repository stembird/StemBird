import assert from 'node:assert/strict'
import { resolveSiteUrl } from './siteUrl'

assert.equal(resolveSiteUrl(null), 'https://stembird.com')
assert.equal(resolveSiteUrl('https://stembird.com'), 'https://stembird.com')
assert.equal(resolveSiteUrl('https://www.stembird.com/'), 'https://stembird.com')
assert.equal(
  resolveSiteUrl('https://preview.example/jobs/scientist?ref=share'),
  'https://stembird.com/jobs/scientist?ref=share'
)
assert.equal(resolveSiteUrl('https://stembird.com/'), 'https://stembird.com')
assert.equal(resolveSiteUrl('http://localhost:3000'), 'http://localhost:3000')
assert.throws(() => resolveSiteUrl('not a url'), /Invalid site URL/)

console.log('siteUrl.test.ts: all assertions passed')

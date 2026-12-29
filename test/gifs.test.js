const assert = require('node:assert/strict')
const test = require('node:test')

const Gifs = require('../gifs')

// Supply ranked results without starting the constructor's metadata fetch.
const bestScores = async (scores) => {
  const gifs = Object.create(Gifs.prototype)
  gifs.search = async () => scores.map((score) => ({ score }))
  const matches = await gifs.bestMatches('wave')
  return matches.map((match) => match.score)
}

test('does not fill empty slots with matches above the threshold', async () => {
  assert.deepEqual(await bestScores([0.1, 0.3, 0.4]), [0.1])
  assert.deepEqual(await bestScores([0.1, 0.25, 0.3]), [0.1, 0.25])
  assert.deepEqual(await bestScores([0.3]), [])
})

test('includes ties for third place but not lower-ranked results', async () => {
  assert.deepEqual(
    await bestScores([0.01, 0.1, 0.2, 0.2, 0.21]),
    [0.01, 0.1, 0.2, 0.2]
  )
})

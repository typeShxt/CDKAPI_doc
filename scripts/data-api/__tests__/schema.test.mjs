import test from 'node:test'
import assert from 'node:assert/strict'
import { paramRows, responseRows, typeOf } from '../schema.mjs'

test('paramRows skips token and keeps required flag', () => {
  const op = { parameters: [
    { name: 'token', in: 'query', required: true, schema: { type: 'string' } },
    { name: 'itemId', in: 'query', required: true, schema: { type: 'string' }, description: '商品ID' },
  ] }
  const rows = paramRows(op)
  assert.equal(rows.length, 1)
  assert.deepEqual([rows[0].name, rows[0].required], ['itemId', true])
})
test('paramRows reads form-urlencoded body', () => {
  const op = { requestBody: { content: { 'application/x-www-form-urlencoded': {
    schema: { required: ['q'], properties: { q: { type: 'string' } } } } } } }
  assert.deepEqual(paramRows(op).map((r) => [r.name, r.in, r.required]), [['q', 'body', true]])
})
test('responseRows flattens nested data', () => {
  const op = { responses: { 200: { content: { 'application/json': { schema: {
    then: { properties: { data: { properties: { a: { type: 'string' },
      b: { type: 'object', properties: { c: { type: 'number' } } } } } } } } } } } } }
  assert.deepEqual(responseRows(op).rows.map((r) => r.path), ['a', 'b', 'b.c'])
})
test('typeOf marks nullable arrays', () => {
  assert.equal(typeOf({ type: ['array', 'null'], items: { type: 'string' } }), 'array<string> | null')
})

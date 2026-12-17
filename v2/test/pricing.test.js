'use strict';
// Unit checks: they call checkout() directly. No server, no database. See SPEC.md.
// The checks are written for you. Where a line has ___ , write in its place the value the rule promises
// (a number). A check whose ___ is still there fails.
const test = require('node:test');
const assert = require('node:assert/strict');
const { checkout, BadRequest } = require('../src/checkout');
const { eventFor } = require('../src/event');

// your concert: the same OFFICE_ID as at the top of the chat
const event = eventFor(process.env.OFFICE_ID || 'T-0000');

test('R2: a ticket with no kind is a regular ticket, and costs 90', () => {
  assert.deepEqual(checkout({}, event), { kind: 'regular', price: 90 });
});

// R2 in SPEC.md: what a vip ticket costs. Write that price in place of ___ .
test("R2: a vip ticket's price", () => {
  assert.equal(checkout({ kind: 'vip' }, event).price, 250);
});

// R3 in SPEC.md: an unknown kind is refused. This check is complete: nothing to fill in.
test('R3: an unknown kind is refused', () => {
  assert.throws(() => checkout({ kind: 'gold' }, event), BadRequest);
});

// R4 in SPEC.md: the concert's promo code takes 20% off; any other code takes nothing off.
// The first line: a vip ticket with the concert's code. Write its price in place of ___ .
// The second line is complete.
test("R4: the concert's code takes 20% off, any other code nothing", () => {
  assert.equal(checkout({ kind: 'vip', promo: event.promo }, event).price, 200);
  assert.equal(checkout({ kind: 'vip', promo: 'NOT-A-CODE' }, event).price, 250);
});

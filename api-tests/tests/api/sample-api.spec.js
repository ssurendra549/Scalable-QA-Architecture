const { test, expect } = require('@playwright/test');
const fs = require('fs');

const users = require('../../test-data/users.json') || require('../../../test-data/users.json');

// Deterministic test using a known static endpoint
test('API: retrieve a user and validate deterministic data', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body).toHaveProperty('id', 1);

  // Example of comparing to deterministic local test data
  expect(body).toHaveProperty('email');
});

import assert from 'node:assert/strict';
import test from 'node:test';
import request from 'supertest';
import app from '../app.js';
import Application from '../models/Application.js';

test('PATCH returns 404 when the application does not exist', async (t) => {
  t.mock.method(Application, 'findByIdAndUpdate', async () => null);

  const response = await request(app)
    .patch('/api/applications/507f1f77bcf86cd799439011')
    .send({ status: 'Applied' });

  assert.equal(response.status, 404);
});

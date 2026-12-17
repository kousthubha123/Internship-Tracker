import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';

const uri = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/tracker_test';
before(() => mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 }));
after(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

const api = () => request(app);

test('create, list, filter, update and delete', async () => {
  const { body } = await api().post('/api/applications').send({ company: ' Acme ', role: 'Intern' }).expect(201);
  assert.equal(body.company, 'Acme');
  assert.equal(body.status, 'Applied');
  assert.equal((await api().get('/api/applications').expect(200)).body.length, 1);
  assert.equal((await api().get('/api/applications?status=Offer')).body.length, 0);
  const url = `/api/applications/${body._id}`;
  assert.equal((await api().patch(url).send({ status: 'Interview' }).expect(200)).body.status, 'Interview');
  await api().delete(url).expect(204);
  await api().delete(url).expect(404);
});

test('rejects bad input', async () => {
  await api().post('/api/applications').send({}).expect(400);
  await api().post('/api/applications').send({ company: 'A', role: 'B', status: 'Nope' }).expect(400);
  await api().post('/api/applications').send({ company: 'A', role: 'B', deadline: 'abc' }).expect(400);
  await api().patch('/api/applications/123').send({}).expect(400);
  await api().get('/api/applications?status=Nope').expect(400);
});

test('PATCH returns 404 when the application does not exist', async () => {
  const id = new mongoose.Types.ObjectId();
  await api().patch(`/api/applications/${id}`).send({ status: 'Offer' }).expect(404);
});
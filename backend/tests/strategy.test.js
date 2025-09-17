const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');

let app, mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGO_URI = uri;

  // import app after MONGO_URI is set
  app = require('../src/app'); // app without listener
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

test('Create a strategy (POST /api/strategies)', async () => {
  const res = await request(app)
    .post('/api/strategies')
    .send({ name: 'Mean Reversion', description: 'test', status: 'Active' })
    .expect(201);
  expect(res.body.name).toBe('Mean Reversion');
  expect(res.body.status).toBe('Active');
  expect(res.body).toHaveProperty('id');
});

test('Filter strategies by status (GET /api/strategies?status=Paused)', async () => {
  // create two active and one paused
  await request(app).post('/api/strategies').send({ name: 'A', status: 'Active' });
  await request(app).post('/api/strategies').send({ name: 'B', status: 'Active' });
  await request(app).post('/api/strategies').send({ name: 'C', status: 'Paused' });

  const res = await request(app).get('/api/strategies').query({ status: 'Paused', page: 1 }).expect(200);
  expect(res.body.total).toBe(1);
  expect(res.body.data.length).toBe(1);
  expect(res.body.data[0].name).toBe('C');
});

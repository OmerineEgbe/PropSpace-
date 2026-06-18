const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');

let mongo;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe('auth routes', () => {
  test('registers a user and stores a hashed password', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'owner',
      email: 'owner@example.com',
      password: 'Password1',
      confirmPassword: 'Password1'
    });

    expect(response.status).toBe(201);
    expect(response.body.data.token).toBeTruthy();
    expect(response.body.data.user.email).toBe('owner@example.com');

    const user = await User.findOne({ email: 'owner@example.com' }).select('+password');
    expect(user.password).not.toBe('Password1');
  });

  test('rejects invalid login credentials', async () => {
    await request(app).post('/api/auth/register').send({
      username: 'owner',
      email: 'owner@example.com',
      password: 'Password1',
      confirmPassword: 'Password1'
    });

    const response = await request(app).post('/api/auth/login').send({
      email: 'owner@example.com',
      password: 'Wrongpass1'
    });

    expect(response.status).toBe(401);
  });
});

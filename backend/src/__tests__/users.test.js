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

async function register() {
  const response = await request(app).post('/api/auth/register').send({
    username: 'owner',
    email: 'owner@example.com',
    password: 'Password1',
    confirmPassword: 'Password1'
  });
  return response.body.data.token;
}

describe('user routes', () => {
  test('updates authenticated profile fields', async () => {
    const token = await register();
    const response = await request(app)
      .put('/api/users/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ username: 'newowner', phoneNumber: '+27123456789', avatar: 'https://example.com/avatar.jpg' });

    expect(response.status).toBe(200);
    expect(response.body.data.user.username).toBe('newowner');
    expect(response.body.data.user.phoneNumber).toBe('+27123456789');
  });

  test('requires the current password before changing password', async () => {
    const token = await register();
    const response = await request(app)
      .put('/api/users/change-password')
      .set('Authorization', `Bearer ${token}`)
      .send({ currentPassword: 'Wrongpass1', newPassword: 'Newpass1', confirmPassword: 'Newpass1' });

    expect(response.status).toBe(400);
  });
});

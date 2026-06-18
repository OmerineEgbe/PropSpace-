const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const Property = require('../models/Property');
const User = require('../models/User');

let mongo;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterEach(async () => {
  await Property.deleteMany({});
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

async function registerUser(username, email) {
  const response = await request(app).post('/api/auth/register').send({
    username,
    email,
    password: 'Password1',
    confirmPassword: 'Password1'
  });
  return response.body.data.token;
}

const listing = {
  title: 'Bright Studio',
  description: 'A bright modern studio close to transport.',
  price: 1200,
  city: 'Cape Town',
  country: 'South Africa',
  propertyType: 'Studio',
  imageUrls: ['https://example.com/studio.jpg']
};

describe('property routes', () => {
  test('blocks unauthenticated property creation', async () => {
    const response = await request(app).post('/api/properties').send(listing);
    expect(response.status).toBe(401);
  });

  test('creates and lists public properties', async () => {
    const token = await registerUser('owner', 'owner@example.com');

    const createResponse = await request(app)
      .post('/api/properties')
      .set('Authorization', `Bearer ${token}`)
      .send(listing);

    expect(createResponse.status).toBe(201);

    const listResponse = await request(app).get('/api/properties?city=Cape&minPrice=1000&maxPrice=1500');
    expect(listResponse.status).toBe(200);
    expect(listResponse.body.data.items).toHaveLength(1);
  });

  test('returns only authored listings from my-listings', async () => {
    const ownerToken = await registerUser('owner', 'owner@example.com');
    const secondToken = await registerUser('second', 'second@example.com');

    await request(app).post('/api/properties').set('Authorization', `Bearer ${ownerToken}`).send(listing);

    const response = await request(app)
      .get('/api/properties/my-listings')
      .set('Authorization', `Bearer ${secondToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data.properties).toHaveLength(0);
  });

  test('blocks cross-user listing updates', async () => {
    const ownerToken = await registerUser('owner', 'owner@example.com');
    const secondToken = await registerUser('second', 'second@example.com');

    const createResponse = await request(app)
      .post('/api/properties')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send(listing);

    const response = await request(app)
      .put(`/api/properties/${createResponse.body.data.property._id}`)
      .set('Authorization', `Bearer ${secondToken}`)
      .send({ ...listing, price: 1300 });

    expect(response.status).toBe(403);
  });
});

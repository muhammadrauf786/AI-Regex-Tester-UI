const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  it('should return 400 if prompt is missing', async () => {
    const res = await request(app)
      .post('/api/generate-regex')
      .send({});
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Prompt is required');
  });

  it('should serve static files', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
  });
});

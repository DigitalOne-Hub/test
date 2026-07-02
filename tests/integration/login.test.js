const request = require('supertest');
const { app } = require('../../app');

describe('Tester /login', () => {
    test('Doit retourner 200 si email et password sont valides', async () => {
        const response = await request(app)
            .post('/login')
            .send({ email: 'test@example.com', password: 'password123' })
            .expect(200);
        expect(response.body.message).toBe('Login successful');
    });
    it('Doit retourner 400 si email est invalide', async () => {
        const response = await request(app)
            .post('/login')
            .send({ email: 'testexample.com', password: 'password123' })
            .expect(400);
        expect(response.body.message).toBe('Invalid email or password');
    });
});

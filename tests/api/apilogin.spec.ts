import { test, expect, type APIRequestContext } from '@playwright/test';

interface SignupPayload {
    username: string;
    password: string;
}

test.describe('API Tests for Demoblaze', () => {

    test('Should register a new user successfully', async ({ request }) => {
        const signupPayload: SignupPayload = {
            username: `testuser_${Date.now()}`,
            password: 'password123'
        };

        const response = await request.post('https://api.demoblaze.com/signup', {
            data: signupPayload
        });

        expect(response.status()).toBe(200);
    });

});

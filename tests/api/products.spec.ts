import { test, expect } from '@playwright/test';

test.describe('Products REST API Validation', () => {
  const BASE_URL = 'https://dummyjson.com';

  test('GET /products returns valid product list and schema', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products?limit=5`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBe(5);

    // Validate schema of first item
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('title');
    expect(firstProduct).toHaveProperty('price');
    expect(typeof firstProduct.price).toBe('number');
  });

  test('POST /products/add creates a new product payload', async ({ request }) => {
    const payload = {
      title: 'Smart Watch Pro',
      price: 149.99,
      category: 'wearables',
    };

    const response = await request.post(`${BASE_URL}/products/add`, {
      data: payload,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe(payload.title);
    expect(body.price).toBe(payload.price);
    expect(body).toHaveProperty('id');
  });
});
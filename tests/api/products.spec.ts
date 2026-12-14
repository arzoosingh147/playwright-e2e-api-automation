import { test, expect } from '@playwright/test';

test.describe('Products REST API Validation', () => {
  const BASE_URL = 'https://fakestoreapi.com';

  test('GET /products returns valid product list and schema', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products`);
    expect(response.status()).toBe(200);

    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
    expect(products.length).toBeGreaterThan(0);

    const firstProduct = products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('title');
    expect(firstProduct).toHaveProperty('price');
    expect(typeof firstProduct.price).toBe('number');
  });

  test('POST /products creates a new product payload', async ({ request }) => {
    const payload = {
      title: 'Smart Watch Pro',
      price: 149.99,
      description: 'AMOLED smartwatch with Bluetooth 5.3',
      category: 'electronics',
    };

    const response = await request.post(`${BASE_URL}/products`, {
      data: payload,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe(payload.title);
    expect(body.price).toBe(payload.price);
    expect(body).toHaveProperty('id');
  });
});
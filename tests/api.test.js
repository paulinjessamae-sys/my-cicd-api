const request = require("supertest");
const app = require("../src/app");
const { calculateTotal } = require("../src/mathUtils");

// 1. UNIT TESTS (Business Logic)
describe("Unit Tests - mathUtils", () => {
  test("calculates total price correctly", () => {
    expect(calculateTotal(100, 3)).toBe(300);
  });

  test("throws error on negative numbers", () => {
    expect(() => calculateTotal(-50, 2)).toThrow("Price and quantity cannot be negative");
  });
});

// 2. INTEGRATION TESTS (API Endpoints)
describe("Integration Tests - API Endpoints", () => {
  test("GET /health should return 200 OK", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });

  test("GET /api/items should return list of items", async () => {
    const res = await request(app).get("/api/items");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("POST /api/calculate should return computed total", async () => {
    const res = await request(app)
      .post("/api/calculate")
      .send({ price: 120, quantity: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body.total).toBe(240);
  });
});
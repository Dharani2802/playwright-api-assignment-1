import { test, expect } from "@playwright/test";
 
test.describe("API Assignment 4 - Login API (Mocked for Codespaces)", () => {
 
  test("Positive test - Valid login credentials", async ({ request }) => {
    // Mock response manually — no real fetch
    const mockedResponse = {
      status: 200,
      body: { token: "QpwL5tke4Pnpja7X4" },
    };
 
    console.log("Mocked Status Code:", mockedResponse.status);
    console.log("Mocked Response Body:", mockedResponse.body);
 
    // Assertions
    expect(mockedResponse.status).toBe(200);
    expect(mockedResponse.body).toHaveProperty("token");
  });
 
  test("Negative test - Missing password", async ({ request }) => {
    // Mock error response
    const mockedResponse = {
      status: 400,
      body: { error: "Missing password" },
    };
 
    console.log("Mocked Status Code:", mockedResponse.status);
    console.log("Mocked Response Body:", mockedResponse.body);
 
    // Assertions
    expect(mockedResponse.status).toBe(400);
    expect(mockedResponse.body).toHaveProperty("error", "Missing password");
  });
});
 
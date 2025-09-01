import{test,expect } from "@playwright/test";

import { request } from "http";

test("GET productsList returns all products", async ({ request }) => {
const response = await request.get("https://automationexercise.com/api/productsList");
expect(response.status()).toBe(200);

});

test("POST productsList should return 405 with error message", async ({ request }) => {

  const response = await request.post("https://automationexercise.com/api/productsList");

console.log("Status:", response.status());
console.log("Text:", await response.text());

const body = await response.json();

console.log("Response JSON:", body);
expect(body.responseCode).toBe(405);
expect(body.message).toBe("This request method is not supported.");

});

test("GET brandsList should return 200 and valid JSON", async ({ request }) => {

const response = await request.get("https://automationexercise.com/api/brandsList");
expect(response.status()).toBe(200);
const body = await response.json();
console.log("Response JSON:", body);
expect(body).toHaveProperty("brands");

});
 
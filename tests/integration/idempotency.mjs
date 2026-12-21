import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const api = "http://localhost:3000/api/bookings";

const booking = {
  fullName: "Demo User",
  email: "demo@example.com",
  phone: "9876543210",
  businessName: "Demo Retail Store",
  businessType: "Retail Shop",
  city: "Vadodara",
  businessDuration: "2 to 5 years",
  monthlyRevenue: "₹50,000 - ₹1,00,000",
  loanProduct: "working-capital",
  loanAmount: 250000,
  tenure: 24,
  purpose: "Purchase additional inventory for business expansion.",
  consent: true,
};

async function submit(data, key) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (key) {
    headers["Idempotency-Key"] = key;
  }

  const response = await fetch(api, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  return {
    status: response.status,
    body: await response.json(),
  };
}

async function runTests() {
  const key = randomUUID();

  const first = await submit(booking, key);

  assert.equal(first.status, 201);
  assert.equal(first.body.success, true);
  assert.equal(first.body.data.duplicate, false);

  console.log("PASS: New booking created");
  console.log("Reference:", first.body.data.referenceId);
  console.log("Key:", key);

  const duplicate = await submit(booking, key);

  assert.equal(duplicate.status, 200);
  assert.equal(duplicate.body.data.duplicate, true);
  assert.equal(
    duplicate.body.data.referenceId,
    first.body.data.referenceId
  );

  console.log("PASS: Duplicate booking prevented");

  const conflict = await submit(
    { ...booking, loanAmount: 350000 },
    key
  );

  assert.equal(conflict.status, 409);

  console.log("PASS: Conflicting payload rejected");

  const missingKey = await submit(booking);

  assert.equal(missingKey.status, 400);

  console.log("PASS: Missing idempotency key rejected");

  const concurrentKey = randomUUID();

  const responses = await Promise.all(
    Array.from({ length: 5 }, () =>
      submit(booking, concurrentKey)
    )
  );

  const created = responses.filter(
    (response) => response.status === 201
  );

  const duplicates = responses.filter(
    (response) => response.status === 200
  );

  assert.equal(created.length, 1);
  assert.equal(duplicates.length, 4);

  const references = new Set(
    responses.map(
      (response) => response.body.data.referenceId
    )
  );

  assert.equal(references.size, 1);

  console.log("PASS: Concurrent duplicate requests prevented");
  console.log("Concurrent key:", concurrentKey);

  console.log("\nAll 5 integration scenarios passed.");
}

runTests().catch((error) => {
  console.error("Integration test failed:", error.message);
  process.exitCode = 1;
});
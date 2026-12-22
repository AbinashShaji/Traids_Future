import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildLeadEmailContent,
  computeLeadDedupKey,
  contactInquirySchema,
  escapeHtml,
  readResendConfig,
  sendLeadNotificationEmail,
} from "../src/lib/contact-email.ts";

const VALID_TEST_ENV = {
  RESEND_API_KEY: "re_test_placeholder_key",
  LEAD_NOTIFICATION_EMAIL: "inbox@example.com",
  LEAD_SENDER_EMAIL: "onboarding@resend.dev",
};

test("readResendConfig: reports all missing required env vars without leaking values", () => {
  const result = readResendConfig({});
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.deepEqual(result.missing, [
      "RESEND_API_KEY",
      "LEAD_NOTIFICATION_EMAIL",
      "LEAD_SENDER_EMAIL",
    ]);
    assert.deepEqual(result.invalid, []);
    assert.match(result.reason, /RESEND_API_KEY/);
    assert.match(result.reason, /LEAD_NOTIFICATION_EMAIL/);
    assert.match(result.reason, /LEAD_SENDER_EMAIL/);
  }
});

test("readResendConfig: supports onboarding@resend.dev and display-name domain sender", () => {
  const testing = readResendConfig(VALID_TEST_ENV);
  assert.equal(testing.ok, true);
  if (testing.ok) {
    assert.equal(testing.config.fromEmail, "onboarding@resend.dev");
    assert.equal(testing.config.toEmail, "inbox@example.com");
  }

  const production = readResendConfig({
    ...VALID_TEST_ENV,
    LEAD_SENDER_EMAIL: "Triads Future <leads@example.com>",
  });
  assert.equal(production.ok, true);
  if (production.ok) {
    assert.equal(production.config.fromEmail, "Triads Future <leads@example.com>");
  }
});

test("readResendConfig: rejects malformed notification or sender email addresses", () => {
  const result = readResendConfig({
    RESEND_API_KEY: "re_test_placeholder_key",
    LEAD_NOTIFICATION_EMAIL: "not-an-email",
    LEAD_SENDER_EMAIL: "Invalid Sender <>",
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.deepEqual(result.invalid, [
      "LEAD_NOTIFICATION_EMAIL",
      "LEAD_SENDER_EMAIL",
    ]);
    assert.ok(!result.reason.includes("re_test_placeholder_key"));
  }
});

test("buildLeadEmailContent: includes all contact fields and escapes HTML against XSS", () => {
  const parsed = contactInquirySchema.parse({
    name: 'Alice <script>alert("x")</script>',
    phone: "+91 90000 12345",
    email: "alice@example.com",
    businessName: "Acme & Co.",
    selectedService: "Brand Strategy",
    message: "Line 1 <img src=x onerror=alert(1)>\nLine 2",
  });

  const email = buildLeadEmailContent(parsed, "20 Dec 2026, 10:30 pm IST");

  assert.ok(email.subject.includes("Brand Strategy"));
  assert.ok(email.text.includes("Alice <script>"));
  assert.ok(email.text.includes("+91 90000 12345"));
  assert.ok(email.text.includes("alice@example.com"));
  assert.ok(email.text.includes("Acme & Co."));
  assert.ok(email.text.includes("Brand Strategy"));
  assert.ok(email.text.includes("20 Dec 2026, 10:30 pm IST"));
  assert.ok(email.text.includes("Line 1 <img src=x onerror=alert(1)>\nLine 2"));

  assert.ok(!email.html.includes("<script>"));
  assert.ok(!email.html.includes("<img src=x"));
  assert.ok(email.html.includes(escapeHtml('<script>alert("x")</script>')));
  assert.ok(email.html.includes("Acme &amp; Co."));
  assert.ok(email.html.includes("Line 1 &lt;img src=x onerror=alert(1)&gt;<br />Line 2"));
});

test("sendLeadNotificationEmail: refuses to send when credentials are missing", async () => {
  const lead = contactInquirySchema.parse({
    name: "Test Visitor",
    phone: "9876543210",
  });

  let called = false;
  const result = await sendLeadNotificationEmail(lead, {
    env: {},
    sendEmail: async () => {
      called = true;
      return { data: { id: "should_not_run" }, error: null, headers: null };
    },
  });

  assert.equal(called, false);
  assert.equal(result.ok, false);
  assert.equal(result.status, "unconfigured");
  if (!result.ok && result.status === "unconfigured") {
    assert.deepEqual(result.missing, [
      "RESEND_API_KEY",
      "LEAD_NOTIFICATION_EMAIL",
      "LEAD_SENDER_EMAIL",
    ]);
  }
});

test("sendLeadNotificationEmail: sets replyTo when email provided and returns emailId on success", async () => {
  const lead = contactInquirySchema.parse({
    name: "Priya Nair",
    phone: "+91 98765 43210",
    email: "priya@example.com",
    businessName: "Nair Studios",
    selectedService: "Web Design",
    message: "Looking for a redesign.",
  });

  let capturedPayload = null;
  const result = await sendLeadNotificationEmail(lead, {
    env: VALID_TEST_ENV,
    now: new Date("2026-12-20T17:00:00Z"),
    sendEmail: async (payload) => {
      capturedPayload = payload;
      return { data: { id: "re_mock_123" }, error: null, headers: null };
    },
  });

  assert.equal(result.ok, true);
  assert.equal(result.status, "sent");
  if (result.ok) {
    assert.equal(result.emailId, "re_mock_123");
  }
  assert.ok(capturedPayload);
  assert.equal(capturedPayload.from, "onboarding@resend.dev");
  assert.equal(capturedPayload.to, "inbox@example.com");
  assert.equal(capturedPayload.replyTo, "priya@example.com");
  assert.ok(capturedPayload.text.includes("Nair Studios"));
  assert.ok(capturedPayload.text.includes("Web Design"));
});

test("sendLeadNotificationEmail: omits replyTo when visitor leaves email empty", async () => {
  const lead = contactInquirySchema.parse({
    name: "Rohan Das",
    phone: "9876543210",
    email: "",
  });

  let capturedPayload = null;
  const result = await sendLeadNotificationEmail(lead, {
    env: VALID_TEST_ENV,
    sendEmail: async (payload) => {
      capturedPayload = payload;
      return { data: { id: "re_mock_456" }, error: null, headers: null };
    },
  });

  assert.equal(result.ok, true);
  assert.ok(capturedPayload);
  assert.equal("replyTo" in capturedPayload, false);
});

test("sendLeadNotificationEmail: fails cleanly on API error, missing id, or thrown exception", async () => {
  const lead = contactInquirySchema.parse({
    name: "Error Case",
    phone: "9876543210",
    email: "err@example.com",
  });

  const apiErrResult = await sendLeadNotificationEmail(lead, {
    env: VALID_TEST_ENV,
    sendEmail: async () => ({
      data: null,
      error: { name: "validation_error", message: "Domain not verified", statusCode: 403 },
      headers: null,
    }),
  });
  assert.equal(apiErrResult.ok, false);
  assert.equal(apiErrResult.status, "error");
  if (!apiErrResult.ok && apiErrResult.status === "error") {
    assert.equal(apiErrResult.errorCode, "validation_error");
  }

  const missingIdResult = await sendLeadNotificationEmail(lead, {
    env: VALID_TEST_ENV,
    sendEmail: async () => ({
      data: { id: "" },
      error: null,
      headers: null,
    }),
  });
  assert.equal(missingIdResult.ok, false);
  assert.equal(missingIdResult.status, "error");
  if (!missingIdResult.ok && missingIdResult.status === "error") {
    assert.equal(missingIdResult.errorCode, "missing_email_id");
  }

  const thrownResult = await sendLeadNotificationEmail(lead, {
    env: VALID_TEST_ENV,
    sendEmail: async () => {
      throw new TypeError("fetch failed");
    },
  });
  assert.equal(thrownResult.ok, false);
  assert.equal(thrownResult.status, "error");
  if (!thrownResult.ok && thrownResult.status === "error") {
    assert.equal(thrownResult.errorCode, "TypeError");
  }
});

test("computeLeadDedupKey: prefers idempotencyKey and falls back to normalized fingerprint", () => {
  const withKey = contactInquirySchema.parse({
    name: "Jane Doe",
    phone: "+91 98765 43210",
    idempotencyKey: "req-abc-123",
  });
  assert.equal(computeLeadDedupKey(withKey), "idem:req-abc-123");

  const a = contactInquirySchema.parse({
    name: "Jane Doe",
    phone: "+91 98765 43210",
    message: "Hello",
  });
  const b = contactInquirySchema.parse({
    name: "jane doe",
    phone: "919876543210",
    message: "hello",
  });
  assert.equal(computeLeadDedupKey(a), computeLeadDedupKey(b));
});

test("security & UX audit: zero Resend mention in client UI, zero WhatsApp Cloud API refs, .env.local gitignored", () => {
  const helperSrc = fs.readFileSync(
    path.join(process.cwd(), "src/lib/contact-email.ts"),
    "utf8"
  );
  const actionSrc = fs.readFileSync(
    path.join(process.cwd(), "src/actions/contact.ts"),
    "utf8"
  );
  const pageSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/contact/contact-page-content.tsx"),
    "utf8"
  );
  const gitignoreSrc = fs.readFileSync(
    path.join(process.cwd(), ".gitignore"),
    "utf8"
  );

  // Never disclose Resend in visitor-facing contact UI
  assert.ok(!/resend/i.test(pageSrc), "contact-page-content.tsx must not mention Resend");
  assert.ok(!/RESEND_API_KEY/.test(pageSrc), "client component must not reference RESEND_API_KEY");
  assert.ok(!/NEXT_PUBLIC_RESEND/i.test(helperSrc + actionSrc + pageSrc));

  // No WhatsApp Cloud API remnants
  for (const forbidden of [
    "whatsapp-lead",
    "sendLeadViaWhatsAppCloudApi",
    "WHATSAPP_ACCESS_TOKEN",
    "WHATSAPP_PHONE_NUMBER_ID",
    "graph.facebook.com",
  ]) {
    assert.ok(!helperSrc.includes(forbidden));
    assert.ok(!actionSrc.includes(forbidden));
    assert.ok(!pageSrc.includes(forbidden));
  }

  // .env.local ignored cleanly
  assert.ok(/^\.env\*$/m.test(gitignoreSrc));
  assert.ok(/^!\.env\.example$/m.test(gitignoreSrc));
});

import assert from "node:assert/strict";
import test from "node:test";
import { isVerifiedPageLoad } from "../lib/network-privacy.mjs";

test("page readiness accepts a rendered, correctly routed cached page", () => {
  for (const status of [200, 304]) {
    assert.equal(isVerifiedPageLoad({ status, pathMatches: true, hasHeading: true, hasFooter: true }), true);
  }
});

test("page readiness rejects errors, redirects, and missing page content", () => {
  for (const status of [302, 404, 500, "none"]) {
    assert.equal(isVerifiedPageLoad({ status, pathMatches: true, hasHeading: true, hasFooter: true }), false);
  }
  assert.equal(isVerifiedPageLoad({ status: 304, pathMatches: false, hasHeading: true, hasFooter: true }), false);
  assert.equal(isVerifiedPageLoad({ status: 304, pathMatches: true, hasHeading: false, hasFooter: true }), false);
  assert.equal(isVerifiedPageLoad({ status: 304, pathMatches: true, hasHeading: true, hasFooter: false }), false);
});

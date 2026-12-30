import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseCompanies } from "./src/data.js";
import { createCompanySearch } from "./src/search.js";

const csv = readFileSync(
  new URL("./public/companies.csv", import.meta.url),
  "utf8"
);

const companies = parseCompanies(csv);
const search = createCompanySearch(companies);

test("Loads all 600 companies", () => {
  assert.equal(companies.length, 600);
});

test("Searches by correct company name", () => {
  const results = search("Manthan Logistics");
  assert.ok(results.length > 0);
});

test("Handles spelling mistakes", () => {
  const results = search("Manthn Logstics");
  assert.ok(
    results.some(({ company }) =>
      company.name.includes("Manthan Logistics")
    )
  );
});

test("Searches by former company name", () => {
  const results = search("Everline Foods Pvt Ltd");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.name,
    "Quillon Agro India Private Limited"
  );
});

test("Searches by exact company number", () => {
  const results = search("U16488TG1997PTC100685");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.company_number,
    "U16488TG1997PTC100685"
  );
});

test("Applies state and status filters", () => {
  const results = search(
    "Manthan Logistics",
    "Telangana",
    "Active"
  );

  assert.ok(results.length > 0);
  assert.ok(
    results.every(
      ({ company }) =>
        company.state === "Telangana" &&
        company.status === "Active"
    )
  );
});

test("Handles empty input", () => {
  assert.equal(search("").length, 600);
});

test("Handles invalid input", () => {
  assert.equal(search("zzzzzzzzxx").length, 0);
});

test("Handles special characters", () => {
  assert.equal(search("@#$%!").length, 0);
});

test("Handles very long input", () => {
  assert.equal(search("a".repeat(200)).length, 0);
});
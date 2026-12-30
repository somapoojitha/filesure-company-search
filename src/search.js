import Fuse from "fuse.js";

function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/\s+/g, " ")
    .trim();
}

function baseName(text) {
  return normalize(text)
    .replace(/\b(private limited|limited|llp)$/, "")
    .trim();
}

function normalizeNumber(text) {
  return normalize(text).replace(/\s/g, "");
}

export function createCompanySearch(companies) {
  const records = companies.map((company) => ({
    company,
    name: normalize(company.name),
    oldName: normalize(company.old_name),
    searchName: baseName(company.name),
    searchOldName: baseName(company.old_name),
    number: normalizeNumber(company.company_number),
  }));

  const fuse = new Fuse(records, {
    keys: ["searchName", "searchOldName"],
    threshold: 0.3,
    ignoreLocation: true,
    includeMatches: true,
  });

  const numberFuse = new Fuse(records, {
    keys: ["number"],
    threshold: 0.15,
    ignoreLocation: true,
  });

  return function search(query, state = "", status = "") {
    const q = normalize(query);
    const numberQuery = normalizeNumber(query);

    // Handle very long input
    if (query.trim().length > 120) return [];

    // Handle input containing only special characters
    if (query.trim() && !q) return [];

    // Apply state and status filters
    const matchesFilters = (company) =>
      (!state || company.state === state) &&
      (!status || company.status === status);

    // Display companies when search is empty
    if (!q) {
      return companies
        .filter(matchesFilters)
        .map((company) => ({
          company,
          matchType: "All companies",
        }));
    }

    const results = [];
    const seen = new Set();

    // Prevent duplicate results
    function add(record, matchType) {
      const company = record.company;

      if (
        !seen.has(company.company_number) &&
        matchesFilters(company)
      ) {
        seen.add(company.company_number);
        results.push({ company, matchType });
      }
    }

    // Exact company number search
    const exactNumber = records.find(
      (record) => record.number === numberQuery
    );

    if (exactNumber) {
      add(exactNumber, "Company number");
      return results;
    }

    // Partial or misspelled company number search
    if (/\d{3,}/.test(numberQuery)) {
      const numberMatches = records.filter(
        (record) => record.number.includes(numberQuery)
      );

      numberMatches.forEach((record) =>
        add(record, "Company number")
      );

      if (
        numberMatches.length === 0 &&
        numberQuery.length >= 8
      ) {
        numberFuse.search(numberQuery).forEach(({ item }) =>
          add(item, "Similar company number")
        );
      }

      return results;
    }

    // Exact company name search
    records
      .filter((record) => record.name === q)
      .forEach((record) => add(record, "Company name"));

    // Exact former name search
    records
      .filter((record) => record.oldName === q)
      .forEach((record) => add(record, "Former name"));

    // Partial company name search
    records
      .filter((record) => record.name.includes(q))
      .forEach((record) => add(record, "Company name"));

    // Partial former name search
    records
      .filter((record) => record.oldName.includes(q))
      .forEach((record) => add(record, "Former name"));

    // Fuzzy search only when no direct matches are found
    const fuzzyQuery = baseName(query);

    if (fuzzyQuery.length >= 3 && results.length === 0) {
      fuse.search(fuzzyQuery).forEach(({ item, matches }) => {
        const formerNameMatch = matches?.every(
          (match) => match.key === "searchOldName"
        );

        add(
          item,
          formerNameMatch
            ? "Similar former name"
            : "Similar name"
        );
      });
    }

    return results;
  };
}
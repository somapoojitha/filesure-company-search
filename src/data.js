import Papa from "papaparse";

export function parseCompanies(csv) {
  const requiredFields = [
    "company_number",
    "name",
    "old_name",
    "state",
    "incorporated",
    "status",
    "paid_up_capital_inr",
  ];

  const result = Papa.parse(csv, {
    header: true,
    skipEmptyLines: "greedy",
    transform: (value) => value.trim(),
  });

  if (
    result.errors.length ||
    !requiredFields.every((field) =>
      result.meta.fields?.includes(field)
    )
  ) {
    throw new Error("Invalid company dataset.");
  }

  if (!result.data.length) {
    throw new Error("No company records found.");
  }

  return result.data;
}

export async function loadCompanies() {
  const response = await fetch(
    `${import.meta.env.BASE_URL}companies.csv`
  );

  if (!response.ok) {
    throw new Error("Unable to load company data.");
  }

  return parseCompanies(await response.text());
}
# Company Directory - FileSure Take-Home Project

A responsive company search application built using the
600 fictional company records provided by FileSure.

## Features

- Search by company name, former name or company number.
- Fuzzy search to handle spelling mistakes.
- Support for common abbreviations such as Pvt and Ltd.
- Filter companies by state and status.
- Display CIN, incorporation date and paid-up capital.
- Helpful messages for invalid input and empty results.
- Responsive desktop and mobile layouts.
- Load more results without displaying all 600 at once.

## Technologies

- React
- Vite
- JavaScript
- CSS
- Fuse.js
- Papa Parse

## System Architecture

CSV Dataset
    |
Data Loading and Validation (data.js)
    |
Search and Ranking (search.js)
    |
State and Status Filtering
    |
React User Interface (App.jsx)

## Design Decisions

The application uses client-side search because the dataset
contains only 600 records. A backend or database would add
unnecessary complexity for this prototype.

Exact and partial matches are prioritized. Fuzzy name
matching is used as a fallback when no direct results exist.

Company numbers are used as unique identifiers because
multiple companies can have the same registered name.

## Run Locally

```bash
npm install
npm run dev
```

## Run Automated Tests

```bash
node --test search.test.js
```

All 10 automated tests passed during local development.

## Production Build

```bash
npm run build
npm run preview
```

## AI-Assisted Development

ChatGPT was used for implementation guidance, debugging,
design suggestions and testing.

During testing, an old-name search returned 14 results,
including unrelated approximate matches. The search logic
was improved by using fuzzy search only when direct
matches are unavailable. The same search then returned
the single relevant company.

## Limitations

The application uses a static fictional dataset and is not
connected to live MCA company records. Fuzzy matching is
approximate and may not handle every possible spelling error.
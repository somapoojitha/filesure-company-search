import { useEffect, useMemo, useState } from "react";
import { loadCompanies } from "./data";
import { createCompanySearch } from "./search";
import "./App.css";

const PAGE_SIZE = 12;

function App() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;

    loadCompanies()
      .then((data) => {
        if (!cancelled) setCompanies(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const search = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(
    () => search(query, state, status),
    [search, query, state, status]
  );

  const states = [...new Set(companies.map((c) => c.state))].sort();
  const statuses = [...new Set(companies.map((c) => c.status))].sort();

  function updateQuery(value) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setQuery("");
    setState("");
    setStatus("");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">Company Directory</div>
        <span className="dataset-label">India · Demo dataset</span>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Find the right company.</h1>
          <p>
            Search by company name, former name or company number.
          </p>

          <div className="search-box">
            <label htmlFor="company-search">Search companies</label>
            <div className="search-row">
              <input
                id="company-search"
                type="search"
                placeholder="Enter company name or CIN"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
              />
              {query && (
                <button onClick={() => updateQuery("")}>
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="examples">
            <span>Try:</span>
            <button onClick={() => updateQuery("Manthan Logistics")}>
              Manthan Logistics
            </button>
            <button onClick={() => updateQuery("Everline Foods")}>
              Everline Foods
            </button>
          </div>

          <div className="filters">
            <label>
              State
              <select
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">All states</option>
                {states.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Status
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">All statuses</option>
                {statuses.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <button className="reset-button" onClick={resetFilters}>
              Reset all
            </button>
          </div>
        </section>

        {loading ? (
          <div className="empty-state">Loading companies...</div>
        ) : error ? (
          <div className="empty-state" role="alert">
            <h2>Unable to load companies</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        ) : query.trim().length > 120 ? (
          <div className="empty-state">
            <h2>Your search is too long</h2>
            <p>Try a shorter company name or registration number.</p>
          </div>
        ) : (
          <>
            <div className="results-header" aria-live="polite">
              <h2>{query.trim() ? "Search results" : "Browse companies"}</h2>
              <span>
                {results.length} of {companies.length} companies
              </span>
            </div>

            {results.length === 0 ? (
              <div className="empty-state">
                <h2>No companies found</h2>
                <p>
                  Check your spelling, try a shorter name or remove filters.
                </p>
                <button onClick={resetFilters}>Reset search</button>
              </div>
            ) : (
              <div className="results-grid">
                {results.slice(0, visibleCount).map(({ company, matchType }) => (
                  <article
                    className="company-card"
                    key={company.company_number}
                  >
                    <div className="card-top">
                      <span
                        className={`status ${company.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {company.status}
                      </span>

                      {matchType !== "All companies" && (
                        <span className="match-type">{matchType}</span>
                      )}
                    </div>

                    <h3>{company.name}</h3>

                    <p className="cin">{company.company_number}</p>

                    {company.old_name && (
                      <p className="old-name">
                        Formerly: {company.old_name}
                      </p>
                    )}

                    <dl className="company-details">
                      <div>
                        <dt>State</dt>
                        <dd>{company.state}</dd>
                      </div>
                      <div>
                        <dt>Incorporated</dt>
                        <dd>{company.incorporated}</dd>
                      </div>
                      <div>
                        <dt>Paid-up capital</dt>
                        <dd>
                          ₹{Number(company.paid_up_capital_inr).toLocaleString("en-IN")}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            )}

            {results.length > visibleCount && (
              <div className="load-more">
                <button
                  onClick={() =>
                    setVisibleCount((count) => count + PAGE_SIZE)
                  }
                >
                  Show more companies
                </button>
              </div>
            )}
          </>
        )}

        <footer>
          Company search prototype · Fictional company records
        </footer>
      </main>
    </div>
  );
}

export default App;
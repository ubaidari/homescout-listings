"use client";

import { FormEvent, useMemo, useState } from "react";
import { properties, Property, PropertyType } from "@/lib/data";

type TypeFilter = "all" | PropertyType;
type PriceFilter = "all" | "under600" | "600to900" | "over900";
type SubmitState = "idle" | "sending" | "sent" | "error";

const typeFilters: { label: string; value: TypeFilter }[] = [
  { label: "All homes", value: "all" },
  { label: "Apartments", value: "apartment" },
  { label: "Houses", value: "house" },
  { label: "Condos", value: "condo" }
];

const priceFilters: { label: string; value: PriceFilter }[] = [
  { label: "Any price", value: "all" },
  { label: "Under $600k", value: "under600" },
  { label: "$600k - $900k", value: "600to900" },
  { label: "$900k+", value: "over900" }
];

function formatCurrency(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(price);
}

function matchesPrice(property: Property, priceFilter: PriceFilter) {
  if (priceFilter === "under600") {
    return property.price < 600000;
  }

  if (priceFilter === "600to900") {
    return property.price >= 600000 && property.price <= 900000;
  }

  if (priceFilter === "over900") {
    return property.price > 900000;
  }

  return true;
}

export default function Home() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [inquiryProperty, setInquiryProperty] = useState<Property>(properties[0]);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const typeMatches = typeFilter === "all" || property.type === typeFilter;
      return typeMatches && matchesPrice(property, priceFilter);
    });
  }, [typeFilter, priceFilter]);

  async function handleInquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("sending");

    const formData = new FormData(event.currentTarget);
    const payload = {
      propertyId: inquiryProperty.id,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? "")
    };

    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setSubmitState("error");
      return;
    }

    event.currentTarget.reset();
    setSubmitState("sent");
  }

  return (
    <main>
      <section className="hero">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="HomeScout home">
            <span className="brand-mark">H</span>
            <span>HomeScout</span>
          </a>
          <div className="nav-links">
            <a href="#listings">Listings</a>
            <a href="#inquire">Inquire</a>
          </div>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Curated real estate intelligence</p>
            <h1>Find a home with texture, calm, and a clear next step.</h1>
            <p className="hero-text">
              HomeScout pairs refined property discovery with a simple inquiry
              flow for buyers who want more signal and less scrolling.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#listings">
                Browse listings
              </a>
              <a className="button secondary" href="#inquire">
                Send inquiry
              </a>
            </div>
          </div>

          <div className="hero-card" aria-label="Featured property summary">
            <div className="hero-image" />
            <div className="hero-card-content">
              <span>Featured residence</span>
              <h2>Cedarline House</h2>
              <p>Bend, 5 beds, cedar-clad studio wing</p>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="HomeScout highlights">
        <div>
          <strong>6</strong>
          <span>Curated properties</span>
        </div>
        <div>
          <strong>3</strong>
          <span>Property types</span>
        </div>
        <div>
          <strong>24h</strong>
          <span>Inquiry response target</span>
        </div>
      </section>

      <section className="section" id="listings">
        <div className="section-heading">
          <p className="eyebrow">Current opportunities</p>
          <h2>Architectural listings with practical filters.</h2>
        </div>

        <div className="filters" aria-label="Property filters">
          <div className="filter-group">
            <span>Type</span>
            <div className="filter-options">
              {typeFilters.map((filter) => (
                <button
                  className={typeFilter === filter.value ? "chip active" : "chip"}
                  key={filter.value}
                  onClick={() => setTypeFilter(filter.value)}
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span>Budget</span>
            <div className="filter-options">
              {priceFilters.map((filter) => (
                <button
                  className={priceFilter === filter.value ? "chip active" : "chip"}
                  key={filter.value}
                  onClick={() => setPriceFilter(filter.value)}
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="listing-grid">
          {filteredProperties.map((property, index) => (
            <article
              className="property-card"
              key={property.id}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div
                className="property-image"
                style={{ background: property.image }}
                aria-hidden="true"
              >
                <span>{property.type}</span>
              </div>
              <div className="property-content">
                <div>
                  <p className="city">{property.city}</p>
                  <h3>{property.title}</h3>
                  <p>{property.description}</p>
                </div>
                <div className="property-facts">
                  <span>{formatCurrency(property.price)}</span>
                  <span>{property.beds} beds</span>
                  <span>{property.baths} baths</span>
                  <span>{property.area.toLocaleString()} sq ft</span>
                </div>
                <div className="card-actions">
                  <button
                    className="text-button"
                    onClick={() => setActiveProperty(property)}
                    type="button"
                  >
                    View details
                  </button>
                  <button
                    className="text-button muted"
                    onClick={() => {
                      setInquiryProperty(property);
                      document.getElementById("inquire")?.scrollIntoView({
                        behavior: "smooth"
                      });
                    }}
                    type="button"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="empty-state">
            No homes match those filters. Try widening the budget or property type.
          </div>
        )}
      </section>

      <section className="inquiry-section" id="inquire">
        <div className="inquiry-panel">
          <div>
            <p className="eyebrow">Private inquiry</p>
            <h2>Ask about a HomeScout listing.</h2>
            <p>
              Choose a property, share your context, and the API route records
              the inquiry in the demo store.
            </p>
          </div>

          <form className="inquiry-form" onSubmit={handleInquirySubmit}>
            <label>
              Property
              <select
                value={inquiryProperty.id}
                onChange={(event) => {
                  const property = properties.find(
                    (item) => item.id === event.target.value
                  );
                  if (property) {
                    setInquiryProperty(property);
                  }
                }}
              >
                {properties.map((property) => (
                  <option key={property.id} value={property.id}>
                    {property.title} - {property.city}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Name
              <input name="name" placeholder="Mara Bennett" required />
            </label>
            <label>
              Email
              <input
                name="email"
                placeholder="mara@example.com"
                required
                type="email"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="I would like to schedule a private viewing next week."
                required
                rows={5}
              />
            </label>
            <button className="button primary form-button" type="submit">
              {submitState === "sending" ? "Sending..." : "Submit inquiry"}
            </button>
            {submitState === "sent" && (
              <p className="form-status success">
                Inquiry received. HomeScout will follow up shortly.
              </p>
            )}
            {submitState === "error" && (
              <p className="form-status error">
                Something went wrong. Please check the fields and try again.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer>
        <span>HomeScout</span>
        <p>Real estate listings and inquiry workflow demo.</p>
      </footer>

      {activeProperty && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProperty(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className="modal-image"
              style={{ background: activeProperty.image }}
              aria-hidden="true"
            />
            <div className="modal-body">
              <button
                className="close-button"
                onClick={() => setActiveProperty(null)}
                type="button"
                aria-label="Close property details"
              >
                Close
              </button>
              <p className="city">{activeProperty.city}</p>
              <h2 id="property-modal-title">{activeProperty.title}</h2>
              <p>{activeProperty.description}</p>
              <div className="property-facts modal-facts">
                <span>{formatCurrency(activeProperty.price)}</span>
                <span>{activeProperty.beds} beds</span>
                <span>{activeProperty.baths} baths</span>
                <span>{activeProperty.area.toLocaleString()} sq ft</span>
              </div>
              <button
                className="button primary"
                onClick={() => {
                  setInquiryProperty(activeProperty);
                  setActiveProperty(null);
                  document.getElementById("inquire")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
                type="button"
              >
                Inquire about this property
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

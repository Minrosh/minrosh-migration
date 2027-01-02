"use client";

import { useMemo, useState } from "react";

/** Match published Home Affairs figures for nominations 1 Jul 2026 – 30 Jun 2027 (checked in page copy 1 Jan 2027). */
const CSIT_MIN = 79_423;
const SSIT_MIN = 146_576;

/** Illustrative mid-2026 planning rate for orientation only (not FX advice). */
const LKR_PER_AUD = 205;

function formatLkr(n) {
  if (!Number.isFinite(n)) return "";
  return `LKR ${Math.round(n).toLocaleString("en-LK")}`;
}

export function TsmitSalaryCheck() {
  const [salary, setSalary] = useState("");
  const [stream, setStream] = useState("csit");
  const [currency, setCurrency] = useState("aud");

  const parsedAud = useMemo(() => {
    const n = Number(String(salary).replace(/,/g, ""));
    return Number.isFinite(n) && String(salary).trim() !== "" && n >= 0 ? n : null;
  }, [salary]);

  const threshold = stream === "ssit" ? SSIT_MIN : CSIT_MIN;
  const meets = parsedAud != null && parsedAud >= threshold;
  const shortfall = parsedAud != null && parsedAud < threshold ? threshold - parsedAud : 0;

  const salaryLkr = parsedAud != null ? parsedAud * LKR_PER_AUD : null;
  const shortfallLkr = shortfall * LKR_PER_AUD;

  return (
    <section className="tsmit-tool bento-hover" aria-labelledby="tsmit-tool-title">
      <p className="section-label">Planning tool</p>
      <h2 id="tsmit-tool-title" className="tsmit-tool__title">
        Employer-sponsored salary check
      </h2>
      <p className="tsmit-tool__lede">
        Compare a gross annual salary offer with the same published floors used in the salary section of this
        page for nominations lodged between 1 July 2026 and 30 June 2027:{" "}
        <strong>Core Skills (CSIT) ${CSIT_MIN.toLocaleString("en-AU")}</strong> and{" "}
        <strong>Specialist Skills (SSIT) ${SSIT_MIN.toLocaleString("en-AU")}</strong>. Confirm the threshold,
        exemptions and stream that apply on the{" "}
        <a
          href="https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers/nominating-a-position/salary-requirements"
          target="_blank"
          rel="noreferrer noopener"
        >
          Home Affairs salary requirements page
        </a>
        .
      </p>
      <fieldset className="tsmit-tool__currency-toggle">
        <legend className="sr-only">Display currency</legend>
        <label className="tsmit-tool__radio">
          <input
            type="radio"
            name="tsmit-currency"
            checked={currency === "aud"}
            onChange={() => setCurrency("aud")}
          />
          Show results in AUD
        </label>
        <label className="tsmit-tool__radio">
          <input
            type="radio"
            name="tsmit-currency"
            checked={currency === "lkr"}
            onChange={() => setCurrency("lkr")}
          />
          Also show illustrative LKR (≈ {LKR_PER_AUD} LKR / AUD)
        </label>
      </fieldset>
      <div className="tsmit-tool__grid">
        <label className="tsmit-tool__field">
          <span>Gross annual salary (AUD)</span>
          <input
            type="text"
            inputMode="decimal"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="e.g. 95000"
            autoComplete="off"
          />
        </label>
        <fieldset className="tsmit-tool__field">
          <legend>Stream (planning)</legend>
          <label className="tsmit-tool__radio">
            <input
              type="radio"
              name="tsmit-stream"
              checked={stream === "csit"}
              onChange={() => setStream("csit")}
            />
            Core Skills (CSIT) — ${CSIT_MIN.toLocaleString("en-AU")}
            {currency === "lkr" ? (
              <span className="tsmit-tool__lkr"> ({formatLkr(CSIT_MIN * LKR_PER_AUD)})</span>
            ) : null}
          </label>
          <label className="tsmit-tool__radio">
            <input
              type="radio"
              name="tsmit-stream"
              checked={stream === "ssit"}
              onChange={() => setStream("ssit")}
            />
            Specialist Skills (SSIT) — ${SSIT_MIN.toLocaleString("en-AU")}
            {currency === "lkr" ? (
              <span className="tsmit-tool__lkr"> ({formatLkr(SSIT_MIN * LKR_PER_AUD)})</span>
            ) : null}
          </label>
        </fieldset>
      </div>
      {parsedAud != null ? (
        <p
          className={`tsmit-tool__result ${meets ? "tsmit-tool__result--ok" : "tsmit-tool__result--warn"}`}
          role="status"
        >
          {meets ? (
            <>
              At <strong>${parsedAud.toLocaleString("en-AU")}</strong>
              {currency === "lkr" && salaryLkr != null ? (
                <>
                  {" "}
                  (<strong>{formatLkr(salaryLkr)}</strong>)
                </>
              ) : null}
              , this meets the published <strong>{stream.toUpperCase()}</strong> floor used on this page for
              that period.
            </>
          ) : (
            <>
              At <strong>${parsedAud.toLocaleString("en-AU")}</strong>
              {currency === "lkr" && salaryLkr != null ? (
                <>
                  {" "}
                  (<strong>{formatLkr(salaryLkr)}</strong>)
                </>
              ) : null}
              , this is <strong>${shortfall.toLocaleString("en-AU")}</strong>
              {currency === "lkr" ? (
                <>
                  {" "}
                  (<strong>{formatLkr(shortfallLkr)}</strong>)
                </>
              ) : null}{" "}
              below the published <strong>{stream.toUpperCase()}</strong> floor for that period. Check the
              official salary requirements page for the threshold that applies to the nomination.
            </>
          )}
        </p>
      ) : (
        <p className="tsmit-tool__hint">Enter a salary amount to compare with the published floors on this page.</p>
      )}
      {currency === "lkr" ? (
        <p className="tsmit-tool__fx-note" role="note">
          LKR figures use a fixed illustrative rate for planning conversations only — not live foreign exchange.
        </p>
      ) : null}
    </section>
  );
}

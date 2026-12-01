// Configuration for the Property Consents Search page.
// Edit this file to point at different services or relabel codes;
// app.js should not need to change.
window.CONSENTS_SEARCH_CONFIG = {
  // Beta / test data banner at the top of the page: true = show, false = hide
  showBetaBanner: true,

  // Disclaimer shown under the intro and in the footer (edit it here only).
  // HTML is allowed, e.g. links: <a href="...">text</a>. Use double quotes inside
  // the HTML and single quotes around each line, and close every tag you open.
  disclaimer: 'The information contained in these records is provided for general informational purposes only. ' +
    'While we strive to keep the data up to date and accurate, any records shown may be incomplete or contain inaccuracies. ' +
    'Any reliance you place on such information is strictly at your own risk. ' +
    'For official property information, you can apply for a ' +
    '<a href="https://www.taupodc.govt.nz/property-and-rates/land-information-memorandums">Land Information Memorandum (LIM)</a>.',

  // ArcGIS Maps SDK for JavaScript version loaded in index.html is set there.

  propertyLayerUrl:
    "https://maps.taupodc.govt.nz/server/rest/services/property/Rateable_Property/FeatureServer/0",
  consentsTableUrl:
    "https://maps.taupodc.govt.nz/server/rest/services/regulatory/consents/FeatureServer/0",

  // Join: property[propertyKeyField] === consent[consentKeyField] (1 : many)
  propertyKeyField: "valuation_id",
  consentKeyField: "PROP_Valuation_Reference_Number",

  // Fields searched with a case-insensitive wildcard (LIKE '%term%').
  // The whole search text, as one phrase, must appear in at least one of these fields.
  searchFields: [
    "valuation_id",
    "address",
    "m_property_legal_desc",
    "m_supplementary_legal_desc",
    "m_cert_of_title"
  ],

  // Consent fields also searched. A match here returns the property the
  // consent belongs to, with the matching consent shown under its address.
  // The consent's own valuation number is included so consents on superseded
  // valuation numbers (no longer in the property layer) can still be found.
  consentSearchFields: ["CONSENT_FILE_ID", "CONSENT_SITE_NAME", "PROP_Valuation_Reference_Number"],
  maxConsentMatches: 2000,

  // Fields where a comma-free search also tries ", " at each word gap
  // ("1 smith street taupo" also matches "1 Smith Street, Taupo"). Property address
  // only, by choice; every field still matches the text as typed and without commas.
  // Could add "m_property_legal_desc", "m_supplementary_legal_desc", "CONSENT_SITE_NAME".
  commaFields: ["address"],

  minSearchLength: 3,
  searchDebounceMs: 300,
  maxResults: 100,

  basemap: "topo-vector",
  // Initial map view (Taupō District)
  initialCenter: [175.95, -38.75],
  initialZoom: 9,
  // Parcel boundaries are drawn at this scale and closer
  parcelMinScale: 20000,

  // Consent application type codes -> category (which tab) and a fallback label.
  // The card shows CONSENT_APPLN_TYPE_DESC from the data; these labels are only used
  // when that's blank. Codes not listed: BC* = building, RC* = resource, else "other".
  consentTypes: {
    // Building – names as shown in the council's consenting system
    BCCOA: { label: "Certificate of Acceptance", category: "building" },
    BCCONSENT: { label: "Building Consent", category: "building" },
    BCEXEMPT: { label: "Exempt Building Work", category: "building" },
    BCEXTTIME: { label: "Extension of Time to Commence or Complete Building Work", category: "building" },
    BCICPU: { label: "Certificate for Public Use (CPU)", category: "building" },
    BCICSAMD: { label: "Compliance Schedule - Amendment (Form 11)", category: "building" },
    BCICSNEW: { label: "Compliance Schedule - New", category: "building" },
    BCISWMP: { label: "Registration of Swimming Pools", category: "building" },
    BCPIM: { label: "Project Information Memorandum", category: "building" },
    BCPIMGF: { label: "PIM - Granny Flat", category: "building" },
    BCREACTIV: { label: "Re-activate", category: "building" },
    // Resource
    RC223224C: { label: "Combined 223/224C", category: "resource" },
    RCBLDLNRES: { label: "Building Line Restriction", category: "resource" },
    RCCERCOMP: { label: "Certificate of Compliance (Section 139)", category: "resource" },
    RCCEREXUSE: { label: "Existing Use Certificate (Section 139A)", category: "resource" },
    RCCOMBINED: { label: "Combined Land Use and Subdivision Consent", category: "resource" },
    RCCONSENT: { label: "Resource Consent", category: "resource" },   // not in the current data; unconfirmed
    RCDEEMBDRY: { label: "Deemed Permitted Boundary Activity (Section 87BA)", category: "resource" },
    RCEXTTIME: { label: "Extension of Time (Section 125)", category: "resource" },
    RCLANDUSE: { label: "Land Use Consent", category: "resource" },
    RCOUTLINE: { label: "Outline Plan", category: "resource" },
    RCPOSTSUB: { label: "Post-Subdivision", category: "resource" },
    RCRIGHTWAY: { label: "Right of Way", category: "resource" },       // assumed; to be confirmed
    RCS224CER: { label: "Compliance Certificate (Section 224)", category: "resource" },
    RCSUBDIVN: { label: "Subdivision Consent", category: "resource" },
    RCVARNCOND: { label: "Variation to Consent Notice Condition (Section 221)", category: "resource" }
  },

  // CONSENT_APPLN_STAGE_CODE -> pill colour, and a fallback label (the card shows
  // CONSENT_APPLN_STAGE_DESC from the data when it has one)
  stages: {
    ISSUED: { label: "Issued", tone: "good" },
    APPROVED: { label: "Approved", tone: "good" },
    COMPLETED: { label: "Completed", tone: "good" },
    CLOSED: { label: "Closed", tone: "neutral" },
    LODGED: { label: "Lodged", tone: "info" },
    RECEIVED: { label: "Received", tone: "info" },
    INPROGRESS: { label: "In progress", tone: "info" },
    MONPROG: { label: "Monitoring in progress", tone: "info" },
    SUSPENDED: { label: "Suspended", tone: "warn" },
    LAPSED: { label: "Lapsed", tone: "warn" },
    WITHDRAWN: { label: "Withdrawn", tone: "neutral" },
    REFUSED: { label: "Refused", tone: "bad" },
    GRANTED: { label: "Granted", tone: "good" },
    RESOLVED: { label: "Resolved", tone: "good" },
    NOTIFIED: { label: "Notified", tone: "info" },
    HEARING: { label: "Hearing", tone: "info" },
    INFREQUEST: { label: "Further information requested", tone: "info" },
    REMINDISSU: { label: "Reminder issued", tone: "info" },
    APPEALED: { label: "Appealed", tone: "warn" },
    EXPIRED: { label: "Expired", tone: "warn" },
    ACTIVE: { label: "Active", tone: "info" },
    BCISSUED: { label: "BC Issued", tone: "good" },
    BCPIMISSUE: { label: "PIM Issued", tone: "good" },
    CCCISSUED: { label: "CCC Issued", tone: "good" },
    BCCCCREFSD: { label: "CCC Refused", tone: "bad" }
  },

  // CONSENT_STATUS letter -> pill colour, and a fallback label used when
  // CONSENT_STATUS_DESC is blank (labels as shown in the council's system, confirmed
  // against example consents).
  // Q and A couldn't be matched to live consents, so they show the raw code.
  statuses: {
    L: { label: "Lodged", tone: "info" },
    C: { label: "Current", tone: "info" },
    D: { label: "Determined", tone: "good" },
    P: { label: "Historic / Archived", tone: "neutral" },
    Q: { label: "Q", tone: "neutral" },
    A: { label: "A", tone: "neutral" },
    R: { label: "Rejected", tone: "bad" },
    X: { label: "Cancelled", tone: "neutral" },
    S: { label: "Suspended", tone: "warn" }
  },

  // Effective date field. When set, the card shows "Effective: <date>" (no line when
  // it's blank). If set to null, every card shows an empty "Effective:" line instead.
  effectiveDateField: "CONSENT_EFFECTIVE_DATE",
  effectiveDatePlaceholder: "",

  // CONSENT_DECISION_TYPE_CODE -> fallback label for the Determined line, used when
  // CONSENT_DECISION_TYPE_DESC is blank. Codes not listed show as-is.
  decisions: {
    GRANTED: { label: "Granted", tone: "good" },
    APPROVED: { label: "Approved", tone: "good" },
    ALLOWED: { label: "Allowed", tone: "good" },
    ISSUED: { label: "Issued", tone: "good" },
    COMPLETED: { label: "Completed", tone: "good" },
    DECLINED: { label: "Declined", tone: "bad" },
    REFUSED: { label: "Refused", tone: "bad" },
    LAPSED: { label: "Lapsed", tone: "warn" },
    EXPIRED: { label: "Expired", tone: "warn" },
    SUSPENDED: { label: "Suspended", tone: "warn" }
  }
};

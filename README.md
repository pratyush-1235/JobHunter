# ResumeMatch Jobs

A browser-based job discovery prototype that parses a PDF or DOCX resume, extracts skills, fetches remote-job listings from public job-board APIs, and ranks listings using a transparent keyword-overlap score.

## Features

- Upload a PDF or DOCX resume.
- Extract text and detect skills in the browser using PDF.js and Mammoth.
- Fetch remote listings from Remotive, RemoteOK, Arbeitnow, and Jobicy.
- Rank jobs using overlap between detected resume skills and job titles/tags.
- Search results by role, company, location, or tag.
- Save jobs locally in browser storage.
- Browse listings without uploading a resume.

## Technology

- React 18 and Vite
- JavaScript
- Tailwind CSS
- PDF.js and Mammoth for local resume text extraction
- Public job-board APIs

## Run locally

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/pratyush-1235/JobHunter.git
cd JobHunter
npm install
npm run dev
```

Open the local URL printed by Vite (normally [http://localhost:5173](http://localhost:5173)).

Create a production build with:

```bash
npm run build
```

## How matching works

The app extracts a set of recognizable skills from the resume text. Each job receives a simple percentage score based on how many of those skills appear in the job title, company name, or tags.

This is a lightweight keyword heuristic—not semantic matching, an ATS score, or a guarantee of suitability. Resume parsing can miss formatting, context, and skills that are not in the built-in dictionary.

## Privacy

Resume parsing and matching happen in the browser; the resume text is not sent to the job-board APIs. Saved listings are stored in the browser's local storage. The app does make network requests to third-party job boards, which can receive normal request metadata such as your IP address.

Avoid uploading sensitive documents to software you have not independently reviewed.

## Data availability

Listings depend on third-party APIs, their terms, rate limits, CORS policies, and response formats. Results can be incomplete or temporarily unavailable. Verify each vacancy on the employer's official application page before applying.

## License

The repository includes a license file. Review it before reusing or redistributing the project.

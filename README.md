# API Metropolitano

An Express API that provides a local HTTP interface to data from the
Metropolitano de Lisboa API. It retrieves information about station and line
waiting times, station details, line service status, service intervals, and
destinations, then returns the upstream JSON responses.

## Data source and attribution

The data is provided by **Metropolitano de Lisboa, E.P.E.** through the
[Metropolitano de Lisboa API](https://api.metrolisboa.pt:8243/) and is licensed
under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/legalcode).

When redistributing or reusing the data, credit the original source and link to
the license. For example:

> Data source: Metropolitano de Lisboa, E.P.E., via the Metropolitano de Lisboa
> API. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode).

This attribution applies to the upstream data, not to this project's source
code. The source code is licensed separately under the MIT License; see
[LICENSE](LICENSE).

## API endpoints

All endpoints use `GET` and are available on the local server at
`http://localhost:3000`.

| Endpoint | Data |
| --- | --- |
| `/tempoEspera/Estacao/todos` | Waiting times for all stations |
| `/tempoEspera/Estacao/:id` | Waiting times for a station |
| `/tempoEspera/Linha/:id` | Waiting times for a line |
| `/infoEstacao/todos` | Information for all stations |
| `/infoEstacao/:id` | Information for a station |
| `/estadoLinha/todos` | Service status for all lines |
| `/estadoLinha/linha/:id` | Service status for a line |
| `/infoIntervalos/:linha/:dia` | Service interval for a line and day |
| `/infoIntervalos/:linha/:dia/:hora` | Service interval for a line, day, and hour |
| `/infoDestinos/todos` | Destination information |

Replace path parameters such as `:id`, `:linha`, `:dia`, and `:hora` with the
values expected by the Metropolitano API. Responses are passed through as JSON.

## Requirements and configuration

- Node.js 20.12 or later
- API consumer credentials: `CONSUMER_KEY` and `CONSUMER_SECRET`
- `BASE_URL`, the base URL for the Metropolitano API (for example,
  `https://api.metrolisboa.pt:8243/`)

Set these variables in a `.env` file in the project root or in the process
environment. Keep credentials private and do not commit them.

The service requests an access token using the OAuth client credentials flow
and reuses it in memory until shortly before it expires. Each running process
has its own token cache. HTTPS certificate verification is enabled.

## Run locally

```sh
npm install
npm run build
npm start
```

The server listens on port `3000`.
Open `http://localhost:3000/` to access the interactive Swagger UI and try
the API endpoints. The OpenAPI specification is available at `/openapi.json`.
Requests to Metropolitano require the credentials configured above; credentials
are used by the server and do not need to be entered in Swagger.

Run the test suite with:

```sh
npm test
```

## Run with Docker

Build the image from the project root:

```sh
docker build -t api-metropolitano .
```

Run the container with the required environment variables from `.env`:

```sh
docker run --rm -p 3000:3000 --env-file .env api-metropolitano
```

Check that the server responds at `http://localhost:3000/`. The API endpoints
that call Metropolitano require valid `BASE_URL`, `CONSUMER_KEY`, and
`CONSUMER_SECRET` values. The `.env` file is not included in the Docker image.

## Deployment

Build the application on the server or in a container before starting it:

```sh
npm ci
npm run build
npm start
```

The build requires the development dependencies, including TypeScript. The
generated `dist` directory is not committed; keep it and the production
dependencies available at runtime, along with Node.js. Configure `BASE_URL`,
`CONSUMER_KEY`, and `CONSUMER_SECRET` through the process environment or a
local `.env` file. `npm start` runs the existing build and does not compile it.

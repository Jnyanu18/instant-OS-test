# Shorty API — URL Shortener

A simple Node.js URL shortener API. 

## Scope & Requirements

- **F1 (Shorten URL)**: Clients can POST to `/shorten` with a JSON payload `{"longUrl": "..."}` to receive a shortened url.
- **F2 (Redirect)**: Clients hitting GET `/:code` will be redirected to the original long URL.
- **F3 (Click Stats)**: Clients can hit GET `/stats/:code` to retrieve click tracking statistics.

## How to run

1. `npm install`
2. `npm start`

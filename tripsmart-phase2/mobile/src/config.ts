// Client configuration. Snack code must be treated as public, so this file holds ONLY values that are safe in a client:
// the Back4App application id and the client key. Never put the master key, REST key for admin use, the scheduler
// secret or any API secret here. Those live in Back4App Cloud Code environment settings.
export const CONFIG = {
  PARSE_SERVER_URL: 'https://parseapi.back4app.com',
  PARSE_APP_ID: 'REPLACE_WITH_BACK4APP_APPLICATION_ID',
  PARSE_CLIENT_KEY: 'REPLACE_WITH_BACK4APP_CLIENT_KEY',
  APP_NAME: 'TripSmart',
  // Credits shown in the app, see docs: architecture, Maps and attribution.
  CREDIT_OSM: '\u00a9 OpenStreetMap contributors',
  CREDIT_WEATHER: 'Weather data by Open-Meteo.com',
} as const;

export const isParseConfigured = () => !CONFIG.PARSE_APP_ID.startsWith('REPLACE_');

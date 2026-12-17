// Screen inventory for the 30 mobile screens. Source of truth for placeholders, gating and the screen index.
// access: "public" = guests allowed. "auth" = signed-in users only (guests are sent to Login).
export type ScreenEntry = {
  n: number;
  title: string;
  route: string; // example URL used by the screen index
  access: 'public' | 'auth';
  functionality: string;
  backend: string;
  phase: number;
};

export const SCREENS: ScreenEntry[] = [
  { n: 1, title: 'Splash', route: '/', access: 'public', functionality: 'Initialize app and session', backend: 'Parse current user, config', phase: 3 },
  { n: 2, title: 'Onboarding', route: '/onboarding', access: 'public', functionality: 'Explain features', backend: 'none', phase: 2 },
  { n: 3, title: 'Login', route: '/login', access: 'public', functionality: 'Authenticate', backend: 'Parse login, beforeLogin', phase: 3 },
  { n: 4, title: 'Registration', route: '/register', access: 'public', functionality: 'Create account', backend: 'signUp, checkUsernameAvailable, email verification', phase: 3 },
  { n: 5, title: 'Forgot password', route: '/forgot-password', access: 'public', functionality: 'Request reset', backend: 'requestPasswordReset', phase: 3 },
  { n: 6, title: 'Home', route: '/home', access: 'public', functionality: 'Upcoming trips and recommendations', backend: 'listMyTrips, recommendAttractions', phase: 4 },
  { n: 7, title: 'Explore', route: '/explore', access: 'public', functionality: 'Discover destinations', backend: 'searchDestinations, recommendAttractions', phase: 4 },
  { n: 8, title: 'Destination search', route: '/search', access: 'public', functionality: 'Search and filter', backend: 'searchDestinations', phase: 4 },
  { n: 9, title: 'Destination details', route: '/destination/lisbon', access: 'public', functionality: 'Show destination data', backend: 'getDestination', phase: 4 },
  { n: 10, title: 'Attractions', route: '/attractions/lisbon', access: 'public', functionality: 'List points of interest', backend: 'getAttractions', phase: 4 },
  { n: 11, title: 'Attraction details', route: '/attraction/belem-tower', access: 'public', functionality: 'Show location and information', backend: 'getAttractionDetails', phase: 4 },
  { n: 12, title: 'Favorites', route: '/favorites', access: 'auth', functionality: 'Manage saved destinations', backend: 'toggleFavorite, listFavorites', phase: 5 },
  { n: 13, title: 'My trips', route: '/trips', access: 'auth', functionality: 'Upcoming and past trips', backend: 'listMyTrips', phase: 5 },
  { n: 14, title: 'Create trip', route: '/trip/new', access: 'auth', functionality: 'Dates, destination, preferences', backend: 'createTrip', phase: 5 },
  { n: 15, title: 'Trip details', route: '/trip/demo', access: 'auth', functionality: 'Trip overview', backend: 'getTripSummary', phase: 5 },
  { n: 16, title: 'Edit trip', route: '/trip/demo/edit', access: 'auth', functionality: 'Update trip information', backend: 'updateTrip', phase: 5 },
  { n: 17, title: 'Itinerary', route: '/trip/demo/itinerary', access: 'auth', functionality: 'Daily schedule', backend: 'getTripSummary', phase: 6 },
  { n: 18, title: 'Generate itinerary', route: '/trip/demo/generate', access: 'auth', functionality: 'Submit planning preferences', backend: 'generateItinerary, getItineraryJobStatus', phase: 6 },
  { n: 19, title: 'Edit itinerary', route: '/trip/demo/edit-itinerary', access: 'auth', functionality: 'Reorder or modify activities', backend: 'addActivity, updateActivity, deleteActivity, reorderActivities, optimizeItinerary', phase: 6 },
  { n: 20, title: 'Map', route: '/map', access: 'public', functionality: 'Display trip locations', backend: 'getAttractions, trip activities', phase: 4 },
  { n: 21, title: 'Weather', route: '/weather', access: 'public', functionality: 'Destination forecast', backend: 'getWeather, checkWeather', phase: 4 },
  { n: 22, title: 'Currency converter', route: '/converter', access: 'public', functionality: 'Convert amounts', backend: 'convertCurrency', phase: 4 },
  { n: 23, title: 'Budget dashboard', route: '/trip/demo/budget', access: 'auth', functionality: 'Spending and remaining budget', backend: 'calculateTripBudget', phase: 5 },
  { n: 24, title: 'Add expense', route: '/trip/demo/add-expense', access: 'auth', functionality: 'Record expense', backend: 'addExpense, convertCurrency', phase: 5 },
  { n: 25, title: 'Expense history', route: '/trip/demo/expenses', access: 'auth', functionality: 'Filter and review expenses', backend: 'listExpenses', phase: 5 },
  { n: 26, title: 'Packing checklist', route: '/trip/demo/packing', access: 'auth', functionality: 'Manage packing items', backend: 'addPackingItem, togglePackingItem, deletePackingItem, generatePackingList', phase: 5 },
  { n: 27, title: 'Travel companions', route: '/trip/demo/companions', access: 'auth', functionality: 'Invite and manage members', backend: 'inviteTripMember, listTripMembers, removeMember, transferOwnership', phase: 5 },
  { n: 28, title: 'Notification center', route: '/alerts', access: 'auth', functionality: 'Read alerts and open related screen', backend: 'Notification rows, markNotificationRead, deep links', phase: 7 },
  { n: 29, title: 'Profile', route: '/profile', access: 'auth', functionality: 'Edit personal information', backend: '_User update, deleteAccount', phase: 3 },
  { n: 30, title: 'Settings', route: '/settings', access: 'auth', functionality: 'Preferences and notification controls', backend: 'UserPreferences, registerDeviceToken', phase: 7 },
];

# Travel Plan Caching System

This document explains how the travel plan caching system works in the travel planner application.

## Overview

The caching system stores travel plans in MongoDB to avoid repeated API calls to the Gemini AI service when users request the same destination, duration, and budget combination.

## How It Works

### 1. API Request Flow

When a user submits a travel plan request:

1. **Check Cache First**: The system queries the database for existing plans with the same:
   - Destination (case-insensitive)
   - Total days
   - Budget amount

2. **Return Cached Data**: If a match is found, the cached plan is returned immediately with `cached: true`

3. **Generate New Plan**: If no cache exists, the Gemini API is called to generate a new plan

4. **Store in Database**: The new plan is automatically saved to the database for future requests

### 2. Database Schema

```typescript
interface TravelPlan {
  destination: string; // Lowercase, trimmed
  totalDays: number; // Number of days
  budget: number; // Budget amount in INR
  planData: any; // The actual travel plan data
  createdAt: Date; // When the plan was created
  updatedAt: Date; // Last update timestamp
}
```

### 3. Unique Index

The system uses a compound unique index on `{destination, totalDays, budget}` to ensure no duplicate plans are stored.

## API Endpoints

### Main Travel Plan API

- **POST** `/api/travel-plan` - Generate or retrieve travel plans

### Cache Management API

- **GET** `/api/travel-plan/cache?action=stats` - Get cache statistics
- **GET** `/api/travel-plan/cache?action=search&destination=paris&totalDays=5&budget=50000` - Search cached plans
- **GET** `/api/travel-plan/cache?action=get&id=plan_id` - Get specific cached plan
- **DELETE** `/api/travel-plan/cache?action=cleanup&daysOld=30` - Clean up old plans
- **DELETE** `/api/travel-plan/cache?action=delete&id=plan_id` - Delete specific plan

## Cache Management

### Admin Interface

Access the cache manager at `/admin` to:

- View cache statistics (total plans, destinations, average budget)
- Search through cached plans
- View popular destinations
- Clean up old plans (older than specified days)
- Delete individual plans

### Cache Statistics

- **Total Plans**: Number of plans stored in database
- **Total Destinations**: Unique destinations covered
- **Average Budget**: Mean budget across all plans
- **Popular Destinations**: Most requested destinations with counts

## Benefits

1. **Faster Response Times**: Cached plans return instantly
2. **Cost Savings**: Reduces Gemini API calls
3. **Better User Experience**: Consistent results for similar requests
4. **Analytics**: Track popular destinations and user preferences

## Cache Invalidation

Plans are automatically cleaned up after 30 days by default. You can:

- Adjust the cleanup period via the admin interface
- Manually delete specific plans
- Set up automated cleanup schedules

## Environment Variables

Ensure these are set in your `.env.local`:

```bash
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

## Usage Examples

### Check if plan is cached

```typescript
const response = await fetch('/api/travel-plan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    destination: 'Paris',
    totalDays: 5,
    budget: 50000,
  }),
});

const data = await response.json();
if (data.cached) {
  console.log('Plan retrieved from cache');
  console.log('Cached at:', data.cachedAt);
} else {
  console.log('New plan generated');
}
```

### Search cached plans

```typescript
const response = await fetch(
  '/api/travel-plan/cache?action=search&destination=paris'
);
const data = await response.json();
console.log('Found plans:', data.plans);
```

## Monitoring

Monitor cache performance through:

- Database query logs
- API response times
- Cache hit/miss ratios
- Storage usage

## Future Enhancements

- Cache warming for popular destinations
- Intelligent cache expiration based on destination popularity
- Cache compression for large plans
- Multi-region cache distribution
- Cache analytics dashboard

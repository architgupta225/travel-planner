export const dummy = {
  destination: 'dehradun',
  dates: '9%2F9%2F2025%20-%209%2F12%2F2025',
  budget: '15000',
  totalDays: 4,
  plan: {
    title: '4-Day Dehradun Trip (Budget: INR 15000)',
    description:
      'A budget-friendly itinerary for exploring Dehradun, covering popular attractions and local experiences.',
    currency: 'INR',
    total_budget: 15000,
    travel_tips: [
      'Best time to visit: March-June and September-November for pleasant weather.',
      'Travel within Dehradun: Opt for shared autos, local buses, or Ola/Uber for cost-effective transportation.',
      'Bargain while shopping, especially in Paltan Bazaar.',
      'Carry comfortable walking shoes.',
      'Stay hydrated and be mindful of the altitude.',
      'Book accommodations and transportation in advance, especially during peak season.',
      'Respect local customs and traditions.',
      'Keep a copy of your ID and important documents.',
      'Inform someone about your itinerary.',
      'Download offline maps for navigation.',
    ],
    daily_itinerary: [
      {
        day: 1,
        theme: 'Arrival & Exploring Dehradun City',
        activities: [
          {
            activity:
              'Arrive at Dehradun Airport (DED) or Dehradun Railway Station (DDN).',
            place: 'Dehradun',
            cost: {
              transport: 500,
              description:
                'Taxi/Auto from Airport/Station to Hotel (negotiate price)',
            },
          },
          {
            activity: 'Check into pre-booked budget hotel/hostel.',
            place: 'Near Rajpur Road/Clock Tower Area',
            cost: {
              accommodation: 1000,
              description: 'Budget-friendly hotel or hostel (pre-booked)',
            },
          },
          {
            activity: "Visit Robber's Cave (Gucchupani)",
            place: "Robber's Cave",
            cost: {
              entry_fee: 25,
              transport: 200,
              food: 150,
              description:
                "Shared auto/local bus to Robber's Cave; Snacks and Maggi",
            },
          },
          {
            activity: 'Explore Tapkeshwar Temple',
            place: 'Tapkeshwar Temple',
            cost: {
              entry_fee: 0,
              transport: 100,
              description:
                "Shared auto to Tapkeshwar Temple from Robber's Cave.  Temple is free to enter",
            },
          },
          {
            activity:
              'Evening stroll at Clock Tower and shopping at Paltan Bazaar',
            place: 'Clock Tower & Paltan Bazaar',
            cost: {
              shopping: 300,
              food: 200,
              description: 'Street food and souvenir shopping (optional)',
            },
          },
          {
            activity: 'Dinner at a local restaurant.',
            place: 'Rajpur Road',
            cost: {
              food: 300,
              description:
                "Delicious North Indian dinner at a budget-friendly restaurant. Consider 'Kumar Sweets'",
            },
          },
        ],
        total_day_cost: 2675,
      },
      {
        day: 2,
        theme: 'Sahastradhara & Malsi Deer Park',
        activities: [
          {
            activity: 'Visit Sahastradhara (Thousand Fold Spring)',
            place: 'Sahastradhara',
            cost: {
              entry_fee: 50,
              transport: 300,
              food: 200,
              description:
                'Shared auto/local bus to Sahastradhara; Snacks and refreshments',
            },
          },
          {
            activity: 'Enjoy bathing in the sulfur-rich water (optional).',
            place: 'Sahastradhara',
            cost: {
              extra: 0,
              description: 'Cost to shower and swim is optional.',
            },
          },
          {
            activity: 'Explore Malsi Deer Park',
            place: 'Malsi Deer Park',
            cost: {
              entry_fee: 25,
              transport: 200,
              food: 150,
              description: 'Shared auto/local bus to Malsi Deer Park',
            },
          },
          {
            activity: 'Lunch at a local restaurant near Rajpur Road.',
            place: 'Rajpur Road',
            cost: {
              food: 300,
              description: 'Budget-friendly lunch at a local restaurant',
            },
          },
          {
            activity:
              'Visit the Forest Research Institute (FRI) (Optional, if time permits).',
            place: 'Forest Research Institute (FRI)',
            cost: {
              entry_fee: 50,
              transport: 100,
              description: 'Shared auto if visiting FRI',
            },
          },
          {
            activity: 'Dinner at a local restaurant.',
            place: 'Near Clock Tower',
            cost: {
              food: 300,
              description:
                'Dinner at a restaurant serving local cuisine. Consider trying momos.',
            },
          },
        ],
        total_day_cost: 1625,
      },
      {
        day: 3,
        theme: 'Day Trip to Mussoorie',
        activities: [
          {
            activity: 'Travel to Mussoorie by shared taxi or local bus.',
            place: 'Mussoorie',
            cost: {
              transport: 400,
              description: 'Shared taxi/bus to Mussoorie (round trip)',
            },
          },
          {
            activity: 'Visit Kempty Falls.',
            place: 'Kempty Falls',
            cost: {
              entry_fee: 50,
              transport: 100,
              food: 200,
              description:
                'Local transport within Mussoorie to Kempty Falls, Snacks and refreshments',
            },
          },
          {
            activity: 'Explore Mall Road and enjoy the views.',
            place: 'Mall Road',
            cost: {
              shopping: 500,
              food: 300,
              description: 'Shopping for souvenirs and enjoying street food',
            },
          },
          {
            activity: 'Gun Hill Point by cable car (optional).',
            place: 'Gun Hill Point',
            cost: {
              entry_fee: 150,
              description: 'Cable car ride to Gun Hill Point (optional)',
            },
          },
          {
            activity: 'Dinner in Mussoorie or back in Dehradun.',
            place: 'Mussoorie/Dehradun',
            cost: {
              food: 300,
              description: 'Dinner at a restaurant',
            },
          },
          {
            activity: 'Return to Dehradun.',
            place: 'Dehradun',
            cost: {
              accommodation: 1000,
              description: 'Stay at the pre-booked hotel/hostel.',
            },
          },
        ],
        total_day_cost: 2850,
      },
      {
        day: 4,
        theme: 'Departure & Local Exploration',
        activities: [
          {
            activity: 'Check out from the hotel.',
            place: 'Dehradun',
            cost: {
              extra: 0,
            },
          },
          {
            activity: 'Visit Mindrolling Monastery (if time permits).',
            place: 'Mindrolling Monastery',
            cost: {
              entry_fee: 50,
              transport: 200,
              food: 150,
              description: 'Shared auto to Mindrolling Monastery; Snacks',
            },
          },
          {
            activity: 'Explore the local markets for last-minute souvenirs.',
            place: 'Paltan Bazaar',
            cost: {
              shopping: 500,
              description: 'Last minute shopping',
            },
          },
          {
            activity: 'Have lunch at a local eatery.',
            place: 'Dehradun',
            cost: {
              food: 300,
              description: 'Enjoy a final meal of local cuisine.',
            },
          },
          {
            activity:
              'Depart from Dehradun Airport (DED) or Railway Station (DDN).',
            place: 'Dehradun',
            cost: {
              transport: 500,
              description: 'Taxi/Auto to Airport/Station (negotiate price)',
            },
          },
        ],
        total_day_cost: 1600,
      },
    ],
    estimated_total_cost: 8750,
    buffer: 6250,
    notes:
      'This is an estimated budget and can vary depending on your spending habits. The buffer can be used for unanticipated expenses, premium dining choices or a more luxurious experience. Accommodation is based on budget friendly hostels, single occupancy hotel rooms might incur additional cost. Transportation costs are estimated assuming shared transportation, private taxi will increase expenditure. Food costs are approximate and based on budget friendly dining. Shopping costs are optional and dependent on your preferences.',
  },
};

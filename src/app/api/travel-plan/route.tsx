import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongo';
import TravelPlan from '@/models/TravelPlan';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { destination, totalDays, budget } = body;

    // Connect to database
    await connectDB();

    // Check if we already have this travel plan in the database
    const existingPlan = await TravelPlan.findOne({
      destination: destination.toLowerCase().trim(),
      totalDays,
      budget,
    });

    if (existingPlan) {
      console.log('Returning cached travel plan from database');
      return NextResponse.json({
        plan: existingPlan.planData,
        cached: true,
        cachedAt: existingPlan.createdAt,
      });
    }

    // If no cached plan exists, generate a new one
    console.log('Generating new travel plan via Gemini API');
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': process.env.GEMINI_API_KEY || '',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Create a detailed ${totalDays}-day travel plan for ${destination} with a budget of ${budget}INR.
                   Include activities, food recommendations, travel tips, and estimated costs.
                   Format the response in JSON with fields: travel_tips(as string array) , 
                   daily_itinerary :an array of object having day:1, theme: "Arrival & Exploring City", 
                   activities as array of object with activity , place and 
                   cost(object with different cost involved) 
                   also add lucide react icons which matches the most or give a very generic icon.
                   Add cost for each day as total_cost.
                   Also add a note at the end.
                   Give a budget summary so that it can be easily visualise in charts.`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    // Parse and validate the response
    let planData = [];
    try {
      if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        const textContent = data.candidates[0].content.parts[0].text;
        const jsonMatch = textContent.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          planData = JSON.parse(jsonMatch[0]);
        }
      }
    } catch (parseError) {
      console.error('Error parsing plan data:', parseError);
      return NextResponse.json(
        { error: 'Failed to parse travel plan' },
        { status: 500 }
      );
    }

    // Store the new travel plan in the database
    try {
      const newTravelPlan = new TravelPlan({
        destination: destination.toLowerCase().trim(),
        totalDays,
        budget,
        planData,
      });

      await newTravelPlan.save();
      console.log('Travel plan saved to database successfully');
    } catch (dbError) {
      console.error('Error saving travel plan to database:', dbError);
      // Continue with the response even if saving fails
    }

    console.log('planData', planData.daily_itinerary[0].activities[2]);

    return NextResponse.json({
      plan: planData,
      cached: false,
    });
  } catch (error) {
    console.error('Error generating travel plan:', error);
    return NextResponse.json(
      { error: 'Failed to generate travel plan' },
      { status: 500 }
    );
  }
}

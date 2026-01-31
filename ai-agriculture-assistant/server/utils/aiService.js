const axios = require('axios');

const getAIResponse = async (prompt) => {
  try {
    console.log('AI Service: Fetching response for prompt...');
    console.log('API Key present:', !!process.env.OPENAI_API_KEY);
    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.log('OpenAI API key not configured, using fallback response');
      return getFallbackResponse(prompt);
    }

    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY.trim()}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('AI Service: OpenAI API request successful');
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error Details:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.error('Invalid OpenAI API Key');
    } else if (error.response?.status === 429) {
      console.error('OpenAI Quota Exceeded');
    }
    // Fallback to mock response if API fails
    console.log('Falling back to mock response due to API error');
    return getFallbackResponse(prompt);
  }
};

const getFallbackResponse = (prompt) => {
  // Check if it's a suggestion request
  if (prompt.includes('crop suggestions and estimated costs')) {
    return `**Recommended Crops**
Based on the current season in India, highly recommended crops include:
1. **Short-duration Paddy**: Profitable in areas with good water availability.
2. **Maize**: Excellent for the current season with moderate water requirements.
3. **Pulses (Moong/Urad)**: Great for soil health and requires less water.

**Cost Estimation**
1. **Paddy**: ₹25,000 - ₹30,000 per acre (including seeds, labor, and fertilizers).
2. **Maize**: ₹15,000 - ₹20,000 per acre.
3. **Pulses**: ₹10,000 - ₹12,000 per acre.

**Market Outlook**
Profit margins are currently favorable for Maize and Pulses due to high market demand. We recommend checking your local Mandi prices for the most accurate daily rates.

*Note: This is a simplified recommendation. For detailed advice, please consult your local agriculture officer.*`;
  }

  // More robust extraction for multi-word crop and problem
  const cropMatch = prompt.match(/growing\s+(.*?)\s+is facing/i);
  const problemMatch = prompt.match(/facing\s+(.*?):\s/i);

  const crop = cropMatch ? cropMatch[1].trim() : 'your crop';
  const problem = problemMatch ? problemMatch[1].trim() : 'the issue';

  return `**Problem Explanation**
The issue you've described with ${crop} (classified as ${problem}) is a concern that many Indian farmers encounter. This can be caused by various factors including environmental stress, pests, or nutrient deficiencies, which may impact your yield if not addressed.

**Diagnosis Steps**
1. **Visual Inspection**: Check the leaves, stems, and roots for any unusual spots, discoloration, or physical damage.
2. **Soil Check**: Ensure the soil moisture is adequate—neither too dry nor waterlogged.
3. **Pest Scouting**: Look for small insects or larvae on the underside of leaves and near the soil base.
4. **Recent History**: Consider if there were any sudden changes in weather or if any new fertilizers were applied recently.

**Solutions**
1. **Immediate Care**: If you suspect a pest or disease, carefully remove the most affected parts of the plant to prevent further spread.
2. **Organic Remedy**: Apply a solution of Neem oil (mix 5-10ml per liter of water with a little soap) and spray it thoroughly on the plants during early morning or late evening.
3. **Nutrient Support**: If the plants look pale, consider applying well-decomposed organic manure or a balanced NPK fertilizer as per local soil test recommendations.
4. **Water Management**: Adjust your irrigation schedule to ensure consistent moisture without over-watering.

For a more precise solution, we recommend contacting your nearest Krishi Vigyan Kendra (KVK) or using the mKisan portal. Regular monitoring of your ${crop} field is the best way to prevent major losses.`;
};

module.exports = { getAIResponse };

const axios = require('axios');

const getAIResponse = async (prompt, targetLanguage = 'English') => {
  try {
    console.log(`AI Service: Fetching response for prompt in ${targetLanguage}...`);
    
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
      console.log('OpenAI API key not configured, using fallback response');
      return getFallbackResponse(prompt, targetLanguage);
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
    
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error:', error.response?.data || error.message);
    return getFallbackResponse(prompt, targetLanguage);
  }
};

const getFallbackResponse = (prompt, targetLanguage = 'English') => {
  const isCropSuggestion = prompt.includes('crop suggestions and estimated costs');
  
  const contents = {
    'English': {
      warning: '> **NOTE:** The AI model is currently in Demo Mode because the OpenAI API Key is missing. Please add your API key to the .env file for real-time AI responses.',
      analysis: '### Problem Analysis\nThe issue you\'ve reported requires attention to prevent yield loss. Based on typical Indian agricultural patterns, this could be due to seasonal shifts or nutrient imbalances.',
      steps: '### Diagnosis Steps\n1. **Visual Check**: Examine leaf underside for tiny pests or fungal spots.\n2. **Soil Test**: Check if soil is compacted or overly acidic.\n3. **Water Audit**: Ensure root zones are moist but not drowned.',
      solutions: '### Solutions\n- **Organic**: Apply Neem Oil spray (5ml/L) or Dashparni Ark for natural pest control.\n- **Nutrient**: Use balanced NPK (19:19:19) or organic compost to boost immunity.\n- **Physical**: Remove and safely burn infected plant parts to stop spread.',
      prevention: '### Prevention\n- Maintain 48-hour monitoring cycles.\n- Implement crop rotation to break pest cycles.\n- Use drip irrigation to reduce fungal growth.',
      cropHeading: '### Recommended Crops (Current Season)',
      cropList: '1. **Short-duration Paddy (Rice)**: Highly suitable for many Indian regions right now.\n2. **Maize (Corn)**: Low water requirement, high yield potential.\n3. **Moong Dal (Pulses)**: Excellent for soil nitrogen fixation.',
      costHeading: '### Cost Estimation (Per Acre)',
      costList: '- **Seeds**: ₹2,500 - ₹4,000\n- **Fertilizers & Pesticides**: ₹6,000 - ₹8,000\n- **Labor & Machinery**: ₹8,000 - ₹12,000\n- **Total**: **₹19,500 - ₹29,000**',
      expertTips: '### Expert Tips\n- Test your soil health before planting.\n- Use certified variety seeds.'
    },
    'Telugu': {
      warning: '> **గమనిక:** OpenAI API కీ లేనందున AI మోడల్ ప్రస్తుతం డెమో మోడ్‌లో ఉంది. నిజ-సమయ AI ప్రతిస్పందనల కోసం దయచేసి .env ఫైల్‌కు మీ API కీని జోడించండి.',
      analysis: '### సమస్య విశ్లేషణ\nమీరు నివేదించిన సమస్య దిగుబడి నష్టాన్ని నివారించడానికి శ్రద్ధ వహించాల్సి ఉంటుంది. సాధారణ భారతీయ వ్యవసాయ పద్ధతుల ఆధారంగా, ఇది కాలానుగుణ మార్పులు లేదా పోషకాల అసమతుల్యత వల్ల కావచ్చు.',
      steps: '### రోగనిర్ధారణ దశలు\n1. **దృశ్య తనిఖీ**: చిన్న తెగుళ్లు లేదా శిలీంధ్ర మచ్చల కోసం ఆకు అడుగు భాగాన్ని పరిశీలించండి.\n2. **మట్టి పరీక్ష**: నేల గట్టిపడిందా లేదా అధిక ఆమ్లత్వంతో ఉందా అని తనిఖీ చేయండి.\n3. **నీటి తనిఖీ**: వేరు మండలాలు తేమగా ఉన్నాయని నిర్ధారించుకోండి.',
      solutions: '### పరిష్కారాలు\n- **సేంద్రియ**: సహజ తెగుళ్ల నివారణ కోసం వేప నూనె స్ప్రే (5ml/L) ఉపయోగించండి.\n- **పోషకాలు**: రోగనిరోధక శక్తిని పెంచడానికి సమతుల్య NPK (19:19:19) లేదా సేంద్రియ కంపోస్ట్ ఉపయోగించండి.\n- **భౌతిక**: వ్యాప్తిని ఆపడానికి సోకిన మొక్కల భాగాలను తొలగించి జాగ్రత్తగా కాల్చివేయండి.',
      prevention: '### నివారణ\n- 48 గంటల పర్యవేక్షణ చక్రాలను నిర్వహించండి.\n- తెగుళ్ల చక్రాలను విచ్ఛిన్నం చేయడానికి పంట మార్పిడిని అమలు చేయండి.\n- శిలీంధ్రాల పెరుగుదలను తగ్గించడానికి బిందు సేద్యం ఉపయోగించండి.',
      cropHeading: '### సిఫార్సు చేయబడిన పంటలు (ప్రస్తుత సీజన్)',
      cropList: '1. **వరి (Rice)**: ప్రస్తుతానికి అనేక భారతీయ ప్రాంతాలకు చాలా అనుకూలం.\n2. **మొక్కజొన్న (Maize)**: తక్కువ నీటి అవసరం, అధిక దిగుబడి సామర్థ్యం.\n3. **పెసర (Moong Dal)**: నేల నత్రజని స్థిరీకరణకు అద్భుతమైనది.',
      costHeading: '### ఖర్చు అంచనా (ఎకరాకు)',
      costList: '- **విత్తనాలు**: ₹2,500 - ₹4,000\n- **ఎరువులు & పురుగుమందులు**: ₹6,000 - ₹8,000\n- **కూలీలు & యంత్రాలు**: ₹8,000 - ₹12,000\n- **మొత్తం**: **₹19,500 - ₹29,000**',
      expertTips: '### నిపుణుల చిట్కాలు\n- నాటడానికి ముందు మీ నేల ఆరోగ్యాన్ని పరీక్షించండి.\n- ధృవీకరించబడిన విత్తనాలను ఉపయోగించండి.'
    },
    'Hindi': {
      warning: '> **नोट:** AI मॉडल वर्तमान में डेमो मोड में है क्योंकि OpenAI API Key गायब है। वास्तविक समय की AI प्रतिक्रियाओं के लिए कृपया .env फ़ाइल में अपनी API कुंजी जोड़ें।',
      analysis: '### समस्या विश्लेषण\nआपके द्वारा रिपोर्ट की गई समस्या पर फसल के नुकसान को रोकने के लिए ध्यान देने की आवश्यकता है। सामान्य भारतीय कृषि पैटर्न के आधार पर, यह मौसमी बदलाव या पोषक तत्वों के असंतुलन के कारण हो सकता है।',
      steps: '### निदान के चरण\n1. **दृश्य जांच**: छोटे कीटों या कवक के धब्बों के लिए पत्ती के निचले हिस्से की जांच करें।\n2. **मिट्टी परीक्षण**: जांचें कि क्या मिट्टी संकुचित है या बहुत अधिक अम्लीय है।\n3. **जल लेखापरीक्षा**: सुनिश्चित करें कि जड़ क्षेत्र नम हैं लेकिन डूबे हुए नहीं हैं।',
      solutions: '### समाधान\n- **जैविक**: प्राकृतिक कीट नियंत्रण के लिए नीम के तेल का स्प्रे (5ml/L) लगाएं।\n- **पोषक तत्व**: रोग प्रतिरोधक क्षमता बढ़ाने के लिए संतुलित NPK (19:19:19) या जैविक खाद का उपयोग करें।\n- **भौतिक**: प्रसार को रोकने के लिए संक्रमित पौधों के हिस्सों को निकालें और सुरक्षित रूप से जला दें।',
      prevention: '### निवारण\n- 48 घंटे के निगरानी चक्र बनाए रखें।\n- कीट चक्रों को तोड़ने के लिए फसल चक्र लागू करें।\n- कवक विकास को कम करने के लिए ड्रिप सिंचाई का उपयोग करें।',
      cropHeading: '### अनुशंसित फसलें (वर्तमान सीजन)',
      cropList: '1. **धान (Rice)**: अभी कई भारतीय क्षेत्रों के लिए अत्यधिक उपयुक्त।\n2. **मक्का (Maize)**: कम पानी की आवश्यकता, उच्च उपज क्षमता।\n3. **मूंग दाल**: मिट्टी के नाइट्रोजन स्थिरीकरण के लिए उत्कृष्ट।',
      costHeading: '### लागत अनुमान (प्रति एकड़)',
      costList: '- **बीज**: ₹2,500 - ₹4,000\n- **उर्वरक और कीटनाशक**: ₹6,000 - ₹8,000\n- **श्रम और मशीनरी**: ₹8,000 - ₹12,000\n- **कुल**: **₹19,500 - ₹29,000**',
      expertTips: '### विशेषज्ञ युक्तियाँ\n- रोपण से पहले अपनी मिट्टी के स्वास्थ्य का परीक्षण करें।\n- प्रमाणित किस्म के बीजों का उपयोग करें।'
    }
  };

  const lang = contents[targetLanguage] || contents['English'];

  if (isCropSuggestion) {
    return `${lang.warning}\n\n${lang.cropHeading}\n${lang.cropList}\n\n${lang.costHeading}\n${lang.costList}\n\n${lang.expertTips}`;
  }

  return `${lang.warning}\n\n${lang.analysis}\n\n${lang.steps}\n\n${lang.solutions}\n\n${lang.prevention}`;
};

module.exports = { getAIResponse };

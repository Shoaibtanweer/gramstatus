// // AI Integration for Instagram Bio & Status Generator
// // This file handles AI-powered content generation using OpenAI's API

// // Configuration
// // const AI_CONFIG = {
// //     apiKey: '', // Add not our  OpenAI API key here security purpos 
// //     model: 'gpt-3.5-turbo',
// //     maxTokens: 150,
// //     temperature: 0.7,
// //     apiUrl: 'https://api.openai.com/v1/chat/completions'
// // };

// // Generate AI-powered content
// async function generateAIContent(mood, language) {
//     // Check if API key is available
//     if (!AI_CONFIG.apiKey) {
//         console.warn('OpenAI API key is not set. Using fallback content.');
//         return null;
//     }

//     // Create prompt based on mood and language
//     const prompt = createPrompt(mood, language);

//     try {
//         const response = await fetch(AI_CONFIG.apiUrl, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${AI_CONFIG.apiKey}`
//             },
//             body: JSON.stringify({
//                 model: AI_CONFIG.model,
//                 messages: [
//                     {
//                         role: 'system',
//                         content: 'You are a creative assistant that generates engaging Instagram bios and captions based on mood and language.'
//                     },
//                     {
//                         role: 'user',
//                         content: prompt
//                     }
//                 ],
//                 max_tokens: AI_CONFIG.maxTokens,
//                 temperature: AI_CONFIG.temperature
//             })
//         });

//         if (!response.ok) {
//             throw new Error(`API request failed with status ${response.status}`);
//         }

//         const data = await response.json();
//         return data.choices[0].message.content.trim();
//     } catch (error) {
//         console.error('Error generating AI content:', error);
//         return null;
//     }
// }

// // Create prompt based on mood and language
// function createPrompt(mood, language) {
//     const moodMap = {
//         love: 'romantic and loving',
//         attitude: 'confident and bold',
//         sad: 'emotional and melancholic',
//         islamic: 'spiritual and faith-based',
//         funny: 'humorous and entertaining',
//         friendship: 'friendly and appreciative',
//         breakup: 'heartbreak and moving on',
//         motivation: 'inspirational and uplifting',
//         birthday: 'celebratory and joyful',
//         life: 'philosophical and thoughtful',
//         alone: 'introspective and independent',
//         'morning-night': 'peaceful and reflective',
//         thoughts: 'deep and meaningful',
//         success: 'ambitious and achievement-oriented',
//         emotional: 'sensitive and heartfelt'
//     };

//     const languageMap = {
//         english: 'English',
//         hindi: 'Hindi',
//         urdu: 'Urdu',
//         arabic: 'Arabic',
//         bengali: 'Bengali',
//         tamil: 'Tamil',
//         telugu: 'Telugu',
//         farsi: 'Farsi'
//     };

//     const moodDescription = moodMap[mood] || 'general';
//     const languageName = languageMap[language] || 'English';

//     return `Generate 5 creative Instagram bios or captions in ${languageName} with a ${moodDescription} tone. Each should be unique and engaging for social media. Return them as a numbered list.`;
// }

// // Set API key (call this function when user provides their API key)
// function setApiKey(apiKey) {
//     AI_CONFIG.apiKey = apiKey;
//     localStorage.setItem('openai_api_key', apiKey);
// }

// // Load API key from localStorage
// function loadApiKey() {
//     const savedApiKey = localStorage.getItem('openai_api_key');
//     if (savedApiKey) {
//         AI_CONFIG.apiKey = savedApiKey;
//     }
// }

// // Initialize
// loadApiKey();
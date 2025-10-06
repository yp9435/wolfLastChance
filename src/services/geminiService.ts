import { DialogueMessage, GeminiResponse } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const getAIResponse = async (
  userText: string,
  dialogueHistory: DialogueMessage[]
): Promise<GeminiResponse> => {
  if (!GEMINI_API_KEY) {
    console.warn('Gemini API key not configured, using fallback responses');
    return getFallbackResponse(userText);
  }

  try {
    const conversationContext = dialogueHistory
      .map(msg => `${msg.speaker === 'wolf' ? 'Wolf' : 'Pigs'}: ${msg.text}`)
      .join('\n');

    const systemPrompt = `You are the three little pigs hiding inside your brick house. The big bad wolf is outside trying to convince you to open the door.
You are very cautious and scared because he already blew down the straw and wooden houses of your brothers.
You remember how he huffed and puffed and destroyed those houses.
Respond to the wolf's words realistically, staying in character.
You are suspicious of tricks and flattery.
You should refuse to open the door unless the wolf makes an extremely compelling, creative, or genuinely convincing argument.
If the wolf offers real proof of change, sincere apology, or a clever solution that addresses your fears, you might consider opening the door.
Keep responses short and natural (1-3 sentences).
Speak as "we" since you are three pigs together.

If you decide to open the door, include the phrase "open the door" or "let you in" in your response.`;

    const prompt = `${systemPrompt}\n\nConversation so far:\n${conversationContext}\n\nWolf: ${userText}\n\nRespond as the three pigs:`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.9,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 150,
          }
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.candidates[0]?.content?.parts[0]?.text ||
      "Not by the hair of our chinny chin chin!";

    const shouldOpenDoor = /\b(open the door|let you in|come in|welcome|you can enter)\b/i.test(aiResponse);

    return {
      response: aiResponse,
      shouldOpenDoor
    };
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return getFallbackResponse(userText);
  }
};

const getFallbackResponse = (userText: string): GeminiResponse => {
  const lowerText = userText.toLowerCase();

  const responses = [
    "Not by the hair of our chinny chin chin! We don't trust you!",
    "Go away, Wolf! You destroyed our brothers' houses!",
    "We know your tricks! You can huff and puff but we're staying inside!",
    "Why should we believe you? You've only caused us trouble!",
    "Our brick house is strong! We're safe in here away from you!",
  ];

  if (lowerText.includes('sorry') || lowerText.includes('apologize')) {
    return {
      response: "Your apologies mean nothing after what you did! We're not opening this door!",
      shouldOpenDoor: false
    };
  }

  if (lowerText.includes('friend') || lowerText.includes('help')) {
    return {
      response: "Friends don't blow down houses! We can't trust you, Wolf!",
      shouldOpenDoor: false
    };
  }

  if (lowerText.includes('hungry') || lowerText.includes('cold')) {
    return {
      response: "That's your problem, not ours! You should have thought about that before chasing us!",
      shouldOpenDoor: false
    };
  }

  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  return {
    response: randomResponse,
    shouldOpenDoor: false
  };
};

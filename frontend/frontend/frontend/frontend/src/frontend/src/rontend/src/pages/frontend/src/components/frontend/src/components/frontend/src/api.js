const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export async function analyzeText(text) {
  try {
    const response = await fetch(`${backendURL}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error('Analysis failed');
    }

    const data = await response.json();
    return data.data || data.message;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to analyze text. Please try again.');
  }
}

export async function generateImage(prompt) {
  try {
    const response = await fetch(`${backendURL}/api/generate-image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error('Image generation failed');
    }

    const data = await response.json();
    return data.data || data.imageUrl;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to generate image. Please try again.');
  }
}

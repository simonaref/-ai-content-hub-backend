import React, { useState } from 'react';
import UploadForm from '../components/UploadForm';
import ResultsDisplay from '../components/ResultsDisplay';
import { analyzeText, generateImage } from '../api';

function Home() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalysis = async (text) => {
    setLoading(true);
    setError('');
    
    try {
      const analysis = await analyzeText(text);
      const imageUrl = await generateImage(text);
      
      setResults({
        analysis,
        imageUrl
      });
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>AI Content Hub</h1>
      <p>Analyze your content with AI and generate relevant images</p>
      
      <UploadForm onSubmit={handleAnalysis} loading={loading} />
      
      {error && <div className="error-message">{error}</div>}
      
      {results && <ResultsDisplay data={results} />}
    </div>
  );
}

export default Home;

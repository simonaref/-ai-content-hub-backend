import React from 'react';

function ResultsDisplay({ data }) {
  if (!data || !data.analysis) {
    return null;
  }

  return (
    <div className="results-display">
      <div className="analysis-section">
        <h2>AI Analysis</h2>
        <div className="analysis-content">
          <p>{data.analysis}</p>
        </div>
      </div>
      
      {data.imageUrl && (
        <div className="image-section">
          <h2>Generated Image</h2>
          <div className="image-container">
            <img 
              src={data.imageUrl} 
              alt="AI generated image based on your content"
              className="generated-image"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultsDisplay;

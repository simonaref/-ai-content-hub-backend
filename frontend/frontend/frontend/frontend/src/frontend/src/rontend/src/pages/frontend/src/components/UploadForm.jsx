import React, { useState } from 'react';

function UploadForm({ onSubmit, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !loading) {
      onSubmit(text);
    }
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="upload-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="content">Enter your content to analyze:</label>
          <textarea
            id="content"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            rows="6"
            disabled={loading}
            required
          />
        </div>
        
        <div className="button-group">
          <button 
            type="submit" 
            className="analyze-btn"
            disabled={loading || !text.trim()}
          >
            {loading ? 'Analyzing...' : 'Analyze with AI'}
          </button>
          
          {text && (
            <button 
              type="button" 
              className="clear-btn"
              onClick={handleClear}
              disabled={loading}
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default UploadForm;

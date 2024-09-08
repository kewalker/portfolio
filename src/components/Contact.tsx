import React, { CSSProperties } from 'react';

const Contact: React.FC = () => {
  const linkStyle: CSSProperties = {
    color: '#00BFFF', // Bright blue for good contrast on dark backgrounds
    textDecoration: 'none',
  };

  const containerStyle: CSSProperties = {
    color: '#FFFFFF', // White text for better readability
    textAlign: 'left', // Left align all text
    padding: '10px', // Optional: Add some padding for a cleaner look
  };

  const headerStyle: CSSProperties = {
    textAlign: 'center', // Center-align the header
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Contact</h1>
      <p style={headerStyle}>
       Kenneth Walker
      </p>
      <p>
        <strong>Email:</strong>{' '}
        <a href="mailto:kenneth.lake.walker@gmail.com" style={linkStyle}>
          kenneth.lake.walker@gmail.com
        </a>
      </p>
      <p>
        <strong>GitHub:</strong>{' '}
        <a
          href="https://github.com/kewalker"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          kewalker
        </a>
      </p>
      <p>
        <strong>LinkedIn:</strong>{' '}
        <a
          href="https://www.linkedin.com/in/kenneth-walker-5b035b115/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Kenneth Walker
        </a>
      </p>
    </div>
  );
};

export default Contact;

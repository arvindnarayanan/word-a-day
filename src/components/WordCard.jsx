import React from 'react';

const WordCard = ({ wordData, isFavorite, onToggleFavorite }) => {
    if (!wordData) return null;

    const { word, meaning, pronunciation, examples, synonyms, antonyms } = wordData;

    return (
        <div className="word-card glass-panel">
            <button
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(wordData)}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
                {isFavorite ? '❤️' : '🤍'}
            </button>
            <div className="word-header">
                <h2 className="word-title">{word}</h2>
                <span className="word-pronunciation">{pronunciation}</span>
            </div>

            <div className="word-body">
                <div className="section meaning-section">
                    <h3>Meaning</h3>
                    <p>{meaning}</p>
                </div>

                {examples && examples.length > 0 && (
                    <div className="section examples-section">
                        <h3>Examples</h3>
                        <ul>
                            {examples.map((ex, index) => (
                                <li key={index}>"{ex}"</li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="chips-container">
                    {synonyms && synonyms.length > 0 && (
                        <div className="chip-group">
                            <h4>Synonyms</h4>
                            <div className="chips">
                                {synonyms.map((syn, i) => (
                                    <span key={i} className="chip synonym">{syn}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {antonyms && antonyms.length > 0 && (
                        <div className="chip-group">
                            <h4>Antonyms</h4>
                            <div className="chips">
                                {antonyms.map((ant, i) => (
                                    <span key={i} className="chip antonym">{ant}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WordCard;

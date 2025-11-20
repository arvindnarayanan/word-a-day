import React from 'react';

const FavoritesList = ({ favorites, onSelectWord, onClose }) => {
    return (
        <div className="favorites-overlay">
            <div className="favorites-modal glass-panel">
                <div className="favorites-header">
                    <h2>Your Favorites ({favorites.length})</h2>
                    <button onClick={onClose} className="close-btn">×</button>
                </div>

                {favorites.length === 0 ? (
                    <div className="empty-state">
                        <p>No favorites yet. Click the ❤️ to add some!</p>
                    </div>
                ) : (
                    <div className="favorites-grid">
                        {favorites.map((fav, index) => (
                            <div
                                key={index}
                                className="favorite-item"
                                onClick={() => onSelectWord(fav)}
                            >
                                <span className="fav-word">{fav.word}</span>
                                <span className="fav-meaning">{fav.meaning.substring(0, 50)}...</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FavoritesList;

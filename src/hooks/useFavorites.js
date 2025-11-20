import { useState, useEffect } from 'react';

export const useFavorites = () => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedFavorites = localStorage.getItem('word-a-day-favorites');
        if (storedFavorites) {
            setFavorites(JSON.parse(storedFavorites));
        }
    }, []);

    const saveFavorites = (newFavorites) => {
        setFavorites(newFavorites);
        localStorage.setItem('word-a-day-favorites', JSON.stringify(newFavorites));
    };

    const addFavorite = (word) => {
        if (!favorites.some(fav => fav.word === word.word)) {
            const newFavorites = [...favorites, word];
            saveFavorites(newFavorites);
        }
    };

    const removeFavorite = (wordText) => {
        const newFavorites = favorites.filter(fav => fav.word !== wordText);
        saveFavorites(newFavorites);
    };

    const isFavorite = (wordText) => {
        return favorites.some(fav => fav.word === wordText);
    };

    return { favorites, addFavorite, removeFavorite, isFavorite };
};

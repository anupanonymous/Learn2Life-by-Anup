import React from 'react';
import Translator from './Translator'; // Assuming this is your translation component

const LessonPopup = ({ lessonContent, rootLanguage, onClose }) => {
    const translatedContent = Translator.translate(lessonContent, rootLanguage);

    return (
        <div className="lesson-popup">
            <div className="popup-content">
                <h3>Lesson in {rootLanguage}</h3>
                <p>{translatedContent}</p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default LessonPopup;

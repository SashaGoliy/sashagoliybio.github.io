import { content } from './content.js';

/**
 * Renders static content into the DOM.
 */
export const Renderer = {
    init: () => {
        const heroTitle = document.getElementById('hero-title');
        const bioText = document.getElementById('bio-text');
        

        if(heroTitle) heroTitle.textContent = content.hero.title;
        if(bioText) bioText.textContent = content.biography.text;




    }
};

import { Renderer } from './renderer.js';
import { Motion } from './motion.js';

/**
 * Main Application Entry
 */
class App {
    constructor() {
        this.bindEvents();
    }

    init() {
        Renderer.init();

        setTimeout(() => {
            Motion.enterHero();
        }, 100);
    }

    bindEvents() {
        const viewBioBtn = document.getElementById('view-bio-btn');
        const backBtn = document.getElementById('back-btn');

        if (viewBioBtn) {
            viewBioBtn.addEventListener('click', () => {
                Motion.transitionToBio();
            });
        }

        if (backBtn) {
            backBtn.addEventListener('click', () => {
                Motion.transitionToHero();
            });
        }
    }
}


const app = new App();
window.addEventListener('DOMContentLoaded', () => app.init());

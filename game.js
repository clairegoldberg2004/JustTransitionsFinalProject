// Game logic for Transition Simulator

class TransitionSimulator {
    constructor() {
        this.currentNode = 'start';
        this.history = [];
        this.init();
    }

    init() {
        this.displayNode(this.currentNode);
        this.setupRestartButton();
        this.setupSourcesButton();
    }

    displayNode(nodeId) {
        const node = storyData[nodeId];
        if (!node) {
            console.error(`Node ${nodeId} not found`);
            return;
        }

        const container = document.getElementById('game-container');
        
        // Add fade-in animation
        container.classList.add('fade-in');
        setTimeout(() => container.classList.remove('fade-in'), 500);

        // Build HTML content
        let html = '';

        // Add context box for start node
        if (nodeId === 'start') {
            html += `
                <div class="context-box">
                    <h2>Initial Context</h2>
                    ${node.vignette}
                </div>
            `;
        } else {
            // Regular vignette
            html += `
                <div class="vignette">
                    ${node.vignette}
                </div>
            `;
        }

        // Add choices if they exist
        if (node.choices && node.choices.length > 0) {
            html += `
                <div class="choices-container">
                    <h3>Your Decision:</h3>
            `;

            node.choices.forEach((choice, index) => {
                // Special handling for start page with expandable details
                if (nodeId === 'start' && choice.detailedDescription) {
                    html += `
                        <div class="choice-card">
                            <div class="choice-header" onclick="game.toggleChoiceDetails(${index})">
                                <div class="choice-label">${choice.label}</div>
                                <div class="choice-description">${choice.description}</div>
                                <div class="expand-indicator" id="expand-${index}">▼ Learn More</div>
                            </div>
                            <div class="choice-details" id="details-${index}" style="display: none;">
                                ${choice.detailedDescription}
                                <button class="select-choice-btn" onclick="game.selectChoice('${choice.nextNode}')">
                                    Choose This Path →
                                </button>
                            </div>
                        </div>
                    `;
                } else {
                    // Regular choice button for other nodes
                    html += `
                        <button class="choice" onclick="game.selectChoice('${choice.nextNode}')">
                            <div class="choice-label">${choice.label}</div>
                            <div class="choice-description">${choice.description}</div>
                        </button>
                    `;
                }
            });

            html += `</div>`;
        } else {
            // End of path (conclusion)
            html += `
                <div class="choices-container">
                    <h3>The End</h3>
                    <p style="font-style: italic; color: #666; margin-top: 15px;">
                        You have reached the conclusion. Click "Start Over" to explore a different path, or visit "Sources" to see references.
                    </p>
                </div>
            `;
            document.getElementById('restart-btn').style.display = 'inline-block';
        }

        container.innerHTML = html;
        
        // Add to history
        this.history.push(nodeId);
    }

    selectChoice(nextNode) {
        this.currentNode = nextNode;
        this.displayNode(nextNode);
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setupRestartButton() {
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.currentNode = 'start';
            this.history = [];
            this.displayNode('start');
            document.getElementById('restart-btn').style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    setupSourcesButton() {
        const sourcesBtn = document.getElementById('sources-btn');
        if (sourcesBtn) {
            sourcesBtn.addEventListener('click', () => {
                this.showSources();
            });
        }
    }

    toggleChoiceDetails(index) {
        const details = document.getElementById(`details-${index}`);
        const indicator = document.getElementById(`expand-${index}`);
        
        if (details.style.display === 'none') {
            details.style.display = 'block';
            indicator.textContent = '▲ Show Less';
        } else {
            details.style.display = 'none';
            indicator.textContent = '▼ Learn More';
        }
    }

    showSources() {
        const container = document.getElementById('game-container');
        
        container.classList.add('fade-in');
        setTimeout(() => container.classList.remove('fade-in'), 500);

        let html = `
            <div class="sources-page">
                <h2>${sourcesData.title}</h2>
                <div class="sources-content">
                    ${sourcesData.content}
                </div>
                <button class="back-btn" onclick="game.displayNode('start')">Back to Story</button>
            </div>
        `;

        container.innerHTML = html;
        document.getElementById('restart-btn').style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize game when page loads
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new TransitionSimulator();
});


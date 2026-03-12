document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyze-form');
    const urlInput = document.getElementById('product-url');
    
    // UI Elements
    const launcher = document.querySelector('.analysis-launcher');
    const processingState = document.getElementById('processing-state');
    const processingStepsList = document.getElementById('processing-steps');
    const progressBar = document.getElementById('progress-bar');
    const timerDisplay = document.getElementById('processing-timer');
    const reportContainer = document.getElementById('dashboard-report');
    const reportTemplate = document.getElementById('report-template');

    const loadingStepsText = [
        "Establishing SECURE socket to ASIN database...",
        "Scraping product metadata and listing copy...",
        "Querying review data (1000+ depth limit)...",
        "Filtering 1-3★ reviews for negative sentiment extraction...",
        "Engaging Neural LLM for semantic clustering...",
        "Cross-referencing complaint tokens against product images...",
        "Compiling Return Risk Matrix and action items..."
    ];

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const url = urlInput.value.trim();
        if(!url) return;

        // Hide launcher, show processing state
        launcher.classList.add('hidden');
        reportContainer.innerHTML = '';
        reportContainer.classList.add('hidden');
        processingStepsList.innerHTML = '';
        processingState.classList.remove('hidden');

        // Initial setup for steps HTML
        loadingStepsText.forEach((stepText, idx) => {
            const li = document.createElement('li');
            li.className = 'step-row';
            li.id = `step-${idx}`;
            li.innerHTML = `
                <div class="step-icon"><i class="ph ph-hourglass-low"></i></div>
                <span class="step-text">${stepText}</span>
            `;
            processingStepsList.appendChild(li);
        });

        startEngineSimulation();
    });

    async function startEngineSimulation() {
        let startTime = Date.now();
        
        // Timer Interval
        const timerInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const seconds = Math.floor(elapsed / 1000);
            const ms = Math.floor((elapsed % 1000) / 10);
            timerDisplay.textContent = `00:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
        }, 50);

        const totalSteps = loadingStepsText.length;

        for (let i = 0; i < totalSteps; i++) {
             // Update progress bar
             const progressPercentage = (i / totalSteps) * 100;
             progressBar.style.width = `${progressPercentage}%`;

            const currentItem = document.getElementById(`step-${i}`);
            currentItem.classList.add('active');
            let iconBox = currentItem.querySelector('.step-icon');
            iconBox.innerHTML = '<i class="ph ph-spinner-gap" style="animation: spin 1s linear infinite;"></i>';

            // Wait a bit to simulate processing time
            const baseWait = 500;
            const randomWait = Math.random() * 800;
            await new Promise(r => setTimeout(r, baseWait + randomWait));

            currentItem.classList.remove('active');
            currentItem.classList.add('done');
            iconBox.innerHTML = '<i class="ph-fill ph-check-circle"></i>';
        }

        // Final completion state
        progressBar.style.width = '100%';
        clearInterval(timerInterval);
        
        // Brief pause before showing dashboard
        setTimeout(() => {
            processingState.classList.add('hidden');
            renderDashboard();
        }, 800);
    }

    function renderDashboard() {
        // Clone template and inject
        const templateContent = reportTemplate.content.cloneNode(true);
        reportContainer.appendChild(templateContent);
        reportContainer.classList.remove('hidden');
        
        // Wait for DOM paint then render charts
        requestAnimationFrame(() => {
            initChart();
        });
    }

    function initChart() {
        const ctx = document.getElementById('distributionChart');
        if (!ctx) return;

        // Chart.js specific configuration for a premium dark-mode look
        Chart.defaults.color = '#9ca3af';
        Chart.defaults.font.family = 'Inter';

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Color Fading', 'Sizing Issues', 'Material Quality', 'Packaging', 'Other'],
                datasets: [{
                    data: [38, 29, 15, 11, 7],
                    backgroundColor: [
                        '#ef4444', // Danger Red
                        '#f59e0b', // Warning Yellow
                        '#8b5cf6', // Primary Purple
                        '#0ea5e9', // Secondary Blue
                        '#374151'  // Neutral Dark
                    ],
                    borderWidth: 2,
                    borderColor: '#111827', // Adjust to match glass panel roughly
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%', // Make it a thin, modern ring
                plugins: {
                    legend: {
                        position: 'right',
                        align: 'center',
                        labels: {
                            color: '#e5e7eb',
                            boxWidth: 12,
                            padding: 20,
                            font: { size: 12, family: 'Inter' }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(17, 24, 39, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#e5e7eb',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return ` ${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });
    }

});

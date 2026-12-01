function castVote(candidateId) {
    const formData = new FormData();
    formData.append('candidate_id', candidateId);
    
    fetch('/vote', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if(data.error) {
            alert(data.error);
        } else {
            alert(data.success);
            window.location.reload();
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    });
}

let voteChart = null;

function initChart() {
    const ctx = document.getElementById('voteChart');
    if (!ctx) return;
    
    const results = window.initialResults || [];
    const labels = results.map(r => r.name);
    const data = results.map(r => r.votes);
    
    // Dynamic premium colors
    const backgroundColors = [
        'rgba(99, 102, 241, 0.8)', // Primary indigo
        'rgba(236, 72, 153, 0.8)', // Secondary pink
        'rgba(14, 165, 233, 0.8)', // Accent sky blue
        'rgba(16, 185, 129, 0.8)', // Success emerald
        'rgba(245, 158, 11, 0.8)', // Amber
        'rgba(139, 92, 246, 0.8)'  // Violet
    ];
    
    const borderColors = [
        'rgba(99, 102, 241, 1)',
        'rgba(236, 72, 153, 1)',
        'rgba(14, 165, 233, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(139, 92, 246, 1)'
    ];

    voteChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                label: 'Votes',
                data: data,
                backgroundColor: backgroundColors.slice(0, data.length),
                borderColor: borderColors.slice(0, data.length),
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f8fafc',
                        font: {
                            family: 'Outfit',
                            size: 14
                        }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

function updateResults() {
    fetch('/api/results')
        .then(res => res.json())
        .then(data => {
            if (voteChart) {
                // Update chart beautifully
                const newVotes = data.map(r => r.votes);
                const hasChanged = JSON.stringify(voteChart.data.datasets[0].data) !== JSON.stringify(newVotes);
                
                if (hasChanged) {
                    voteChart.data.datasets[0].data = newVotes;
                    voteChart.update();
                }
            } else {
                // Fallback to text if chart failed
                data.forEach(candidate => {
                    const el = document.getElementById('votes-' + candidate.name);
                    if(el) {
                        el.innerText = candidate.votes + ' votes';
                    }
                });
            }
        });
}

// Initialize chart on load
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    if(document.getElementById('voteChart')) {
        setInterval(updateResults, 3000); // Poll purely for animation/results every 3s
    }
});

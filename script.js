// Mock projects data
const projects = [
    { id: 1, title: 'E-commerce Website', description: 'Built with HTML, CSS, JavaScript' },
    { id: 2, title: 'Todo App', description: 'A simple task management app' },
    { id: 3, title: 'Weather Dashboard', description: 'Real-time weather updates' }
];

// Mock skills data
const skills = ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'];

// Function to display projects
function displayProjects() {
    const projectList = document.querySelector('.project-list');
    projects.forEach(project => {
        const projectDiv = document.createElement('div');
        projectDiv.className = 'project-item';
        projectDiv.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;
        projectList.appendChild(projectDiv);
    });
}

// Function to log skills
function logSkills() {
    console.log('Skills:', skills);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProjects();
    logSkills();
    console.log('Portfolio loaded successfully!');
});

// Simple click handler
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        console.log('Navigating to:', this.textContent);
    });
});
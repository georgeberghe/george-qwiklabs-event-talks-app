const eventTalksData = [
    {
        id: "talk1",
        title: "The Future of AI in Web Development",
        speakers: ["Alice Wonderland"],
        category: ["AI", "Web Development", "Frontend"],
        duration: 60, // minutes
        description: "Explore how AI is revolutionizing web development workflows, from code generation to intelligent UIs."
    },
    {
        id: "talk2",
        title: "Mastering Microservices with Node.js",
        speakers: ["Bob The Builder"],
        category: ["Backend", "Node.js", "Architecture"],
        duration: 60,
        description: "A deep dive into building scalable and resilient microservices using Node.js and related technologies."
    },
    {
        id: "talk3",
        title: "Advanced CSS Techniques for Modern UIs",
        speakers: ["Charlie Chaplin", "Diana Prince"],
        category: ["Frontend", "CSS", "Design"],
        duration: 60,
        description: "Unlock the power of CSS with advanced techniques like custom properties, grid layouts, and animation."
    },
    {
        id: "talk4",
        title: "Demystifying Cloud Native Security",
        speakers: ["Eve Harrington"],
        category: ["Security", "Cloud Native", "DevOps"],
        duration: 60,
        description: "Understand the challenges and best practices for securing applications in cloud-native environments."
    },
    {
        id: "talk5",
        title: "Effective Data Visualization with D3.js",
        speakers: ["Frank Sinatra"],
        category: ["Frontend", "Data Visualization", "JavaScript"],
        duration: 60,
        description: "Learn how to create compelling and interactive data visualizations using the D3.js library."
    },
    {
        id: "talk6",
        title: "CI/CD Pipelines for the Modern Developer",
        speakers: ["Grace Hopper"],
        category: ["DevOps", "Automation", "CI/CD"],
        duration: 60,
        description: "Build robust and efficient CI/CD pipelines to accelerate your software delivery process."
    }
];

const eventStartTime = new Date();
eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

const transitionDuration = 10; // minutes
const lunchBreakDuration = 60; // minutes
const lunchBreakAfterTalks = 3;

function calculateSchedule(talks) {
    let currentTime = new Date(eventStartTime);
    const scheduledItems = [];
    let talkIndex = 0;

    for (let i = 0; i < talks.length; i++) {
        // Add talk
        const talk = { ...talks[i] };
        talk.start_time = new Date(currentTime);
        currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
        talk.end_time = new Date(currentTime);
        scheduledItems.push({ type: "talk", ...talk });
        talkIndex++;

        // Add transition if not the last talk
        if (i < talks.length - 1) {
            currentTime.setMinutes(currentTime.getMinutes() + transitionDuration);
            scheduledItems.push({
                type: "transition",
                duration: transitionDuration,
                start_time: new Date(talk.end_time),
                end_time: new Date(currentTime)
            });
        }

        // Add lunch break after specified number of talks
        if (talkIndex === lunchBreakAfterTalks) {
            const lunchStartTime = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + lunchBreakDuration);
            const lunchEndTime = new Date(currentTime);
            scheduledItems.push({
                type: "break",
                title: "Lunch Break",
                duration: lunchBreakDuration,
                start_time: lunchStartTime,
                end_time: lunchEndTime
            });
        }
    }
    return scheduledItems;
}

const scheduledEvent = calculateSchedule(eventTalksData);

// Utility to format time
function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Function to render the schedule
function renderSchedule(items) {
    const scheduleContainer = document.getElementById("schedule");
    scheduleContainer.innerHTML = ""; // Clear previous content

    items.forEach(item => {
        let itemHtml = '';
        const startTimeFormatted = formatTime(item.start_time);
        const endTimeFormatted = formatTime(item.end_time);

        if (item.type === "talk") {
            itemHtml = `
                <div class="schedule-item talk" data-categories="${item.category.join(' ').toLowerCase()}">
                    <span class="time">${startTimeFormatted} - ${endTimeFormatted}</span>
                    <h2>${item.title}</h2>
                    <p class="speakers">Speaker(s): ${item.speakers.join(", ")}</p>
                    <p class="categories">
                        ${item.category.map(cat => `<span class="category-tag">${cat}</span>`).join("")}
                    </p>
                    <p class="description">${item.description}</p>
                </div>
            `;
        } else if (item.type === "break") {
            itemHtml = `
                <div class="schedule-item break">
                    <span class="time">${startTimeFormatted} - ${endTimeFormatted}</span>
                    <h3>${item.title}</h3>
                </div>
            `;
        } else if (item.type === "transition") {
             itemHtml = `
                <div class="schedule-item transition">
                    <span class="time">${startTimeFormatted} - ${endTimeFormatted}</span>
                    <p>Transition / Break (${item.duration} min)</p>
                </div>
            `;
        }
        scheduleContainer.innerHTML += itemHtml;
    });
}

// Initial render of the full schedule
renderSchedule(scheduledEvent);

// Search functionality
const categorySearchInput = document.getElementById("categorySearch");

categorySearchInput.addEventListener("keyup", (event) => {
    const searchTerm = event.target.value.toLowerCase();
    
    const filteredScheduledEvents = scheduledEvent.filter(item => {
        if (item.type === "talk") {
            return item.category.some(cat => cat.toLowerCase().includes(searchTerm));
        }
        return true; // Always include breaks and transitions
    });

    renderSchedule(filteredScheduledEvents);
});
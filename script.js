document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Mock Data: Array of job objects
    const jobsData = [
        {
            id: 1,
            title: "Full Stack Web Developer",
            company: "TechNova Solutions",
            location: "Pune",
            type: "Full-Time",
            salary: "₹8,00,000/yr",
            posted: "2 days ago"
        },
        {
            id: 2,
            title: "Embedded Systems Engineer",
            company: "IoT Core Innovations",
            location: "Pune",
            type: "Full-Time",
            salary: "₹6,50,000/yr",
            posted: "1 day ago"
        },
        {
            id: 3,
            title: "Frontend React Developer",
            company: "Creative Web Agency",
            location: "Remote",
            type: "Contract",
            salary: "₹500/hr",
            posted: "4 hours ago"
        },
        {
            id: 4,
            title: "Backend Node.js Developer",
            company: "DataSync",
            location: "Mumbai",
            type: "Full-Time",
            salary: "₹12,00,000/yr",
            posted: "3 days ago"
        },
        {
            id: 5,
            title: "UI/UX Design Intern",
            company: "PixelPerfect",
            location: "Remote",
            type: "Internship",
            salary: "₹15,000/mo",
            posted: "5 hours ago"
        }
    ];

    // DOM Elements
    const jobsContainer = document.getElementById("jobs-container");
    const jobCount = document.getElementById("job-count");
    const searchKeyword = document.getElementById("search-keyword");
    const searchLocation = document.getElementById("search-location");
    const searchBtn = document.getElementById("search-btn");

    // 2. Function to render jobs to the HTML
    function renderJobs(jobs) {
        jobsContainer.innerHTML = ""; // Clear current jobs

        if (jobs.length === 0) {
            jobsContainer.innerHTML = "<p style='color: #64748b; text-align: center; padding: 20px;'>No jobs found matching your criteria.</p>";
            jobCount.innerText = "0 jobs found";
            return;
        }

        jobCount.innerText = `Showing ${jobs.length} jobs`;

        jobs.forEach(job => {
            // Create the HTML structure for each job card
            const jobCard = document.createElement("div");
            jobCard.classList.add("job-card");

            jobCard.innerHTML = `
                <div class="job-info">
                    <h3>${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                    <div class="job-tags">
                        <span class="tag"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                        <span class="tag"><i class="fas fa-briefcase"></i> ${job.type}</span>
                        <span class="tag"><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                    </div>
                </div>
                <div class="job-action">
                    <button class="apply-btn">Apply Now</button>
                    <p style="font-size: 0.8em; color: #64748b; margin-top: 10px; text-align: right;">${job.posted}</p>
                </div>
            `;
            jobsContainer.appendChild(jobCard);
        });
    }

    // 3. Initial render of all jobs
    renderJobs(jobsData);

    // 4. Search & Filter Logic
    function filterJobs() {
        const keyword = searchKeyword.value.toLowerCase();
        const location = searchLocation.value.toLowerCase();

        const filteredJobs = jobsData.filter(job => {
            // Check if title or company includes the keyword
            const matchesKeyword = job.title.toLowerCase().includes(keyword) || job.company.toLowerCase().includes(keyword);
            // Check if location matches
            const matchesLocation = job.location.toLowerCase().includes(location);
            
            return matchesKeyword && matchesLocation;
        });

        renderJobs(filteredJobs);
    }

    // Trigger filter when clicking the Search button
    searchBtn.addEventListener("click", filterJobs);

    // Optional: Trigger filter automatically as the user types (Live Search)
    searchKeyword.addEventListener("keyup", filterJobs);
    searchLocation.addEventListener("keyup", filterJobs);
});
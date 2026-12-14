const portfolioData = {
    name: "Yongama Nonkcela",
    role: "Full-Stack Developer",
    summary:
        "I design and build reliable backend systems, APIs, and scalable services, and I am currently majoring in cloud computing with a focus on Amazon Web Services (AWS).",
    about: [
        "I am a backend-focused engineer who enjoys turning complex product ideas into dependable systems that are easy to evolve.",
        "My work spans API design, database modeling, integrations, and performance improvements, always with an eye on reliability and developer experience.",
        "I am passionate about crafting practical solutions that support both users and teams as products grow.",
        "I am currently majoring in cloud computing with a focus on Amazon Web Services (AWS), building my knowledge of cloud architecture and services."
    ],
    skills: ["Python", "Node.js", "REST APIs", "PostgreSQL", "Docker", "System Design", "AWS Cloud (In Progress)", "Java"],
    projects: [
        {
            title: "Mediline",
            tagline: "Healthcare made simpler",
            featured: true,
            description:
                "A clinic booking and healthcare support platform for appointment scheduling and connecting users with essential medical services.",
            stack: ["Java", "HTML", "JavaScript", "Node.js", "PostgreSQL", "REST APIs"],
            link: "https://github.com/Yongama009/mediline"
        },
        {
            title: "Backend API Projects",
            description: "A collection of backend solutions focused on API design, data handling, and service reliability.",
            stack: ["Python", "Node.js", "PostgreSQL"],
            link: "https://github.com/Yongama009"
        },
        {
            title: "System Automation Work",
            description: "Practical automation projects that reduce repetitive work and improve developer productivity.",
            stack: ["Python", "Docker", "Linux"],
            link: "https://github.com/Yongama009"
        }
    ],
    contact: {
        email: "yongamanonkcela2000@gmail.com",
        github: "https://github.com/Yongama009",
        linkedin: "https://www.linkedin.com/in/yongama-nonkcela-518079277/"
    }
};

document.getElementById("hero-summary").textContent = portfolioData.summary;

const aboutContent = document.getElementById("about-content");
portfolioData.about.forEach((paragraph) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    aboutContent.appendChild(element);
});

const skillList = document.getElementById("skill-list");
portfolioData.skills.forEach((skill) => {
    const element = document.createElement("div");
    element.className = "skill";
    element.textContent = skill;
    skillList.appendChild(element);
});

const projectGrid = document.getElementById("project-grid");
portfolioData.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = project.featured ? "card card-featured" : "card";

    const title = document.createElement("h3");
    title.textContent = project.title;
    card.appendChild(title);

    if (project.tagline) {
        const tagline = document.createElement("p");
        tagline.className = "tagline";
        tagline.textContent = project.tagline;
        card.appendChild(tagline);
    }

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = project.description;
    card.appendChild(description);

    const techList = document.createElement("ul");
    techList.className = "tech-list";
    project.stack.forEach((technology) => {
        const item = document.createElement("li");
        item.textContent = technology;
        techList.appendChild(item);
    });
    card.appendChild(techList);

    if (project.link) {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = "View project";
        card.appendChild(link);
    }

    projectGrid.appendChild(card);
});

const contactLinks = document.getElementById("contact-links");
const emailDetails = document.createElement("details");
emailDetails.className = "contact-email";

const emailSummary = document.createElement("summary");
emailSummary.className = "contact-link";
emailSummary.textContent = "Email";

const emailLink = document.createElement("a");
emailLink.className = "contact-link";
emailLink.href = `mailto:${portfolioData.contact.email}`;
emailLink.textContent = portfolioData.contact.email;

emailDetails.append(emailSummary, emailLink);
contactLinks.appendChild(emailDetails);

[
    { label: "GitHub", href: portfolioData.contact.github },
    { label: "LinkedIn", href: portfolioData.contact.linkedin }
].forEach((contact) => {
    const link = document.createElement("a");
    link.className = "contact-link";
    link.href = contact.href;
    if (!contact.href.startsWith("mailto:")) {
        link.target = "_blank";
        link.rel = "noreferrer";
    }
    link.textContent = contact.label;
    contactLinks.appendChild(link);
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

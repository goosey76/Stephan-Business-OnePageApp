document.addEventListener("DOMContentLoaded", () => {
    // Hero Section Image Carousel
    const heroSection = document.querySelector(".hero-section");
    const navigationDots = document.querySelector(".navigation-dots");
    const heroImages = [
        "./assets/herosection/seul.jpg",
        "./assets/herosection/cityScraper.png",
        "./assets/herosection/Stairs.jpg",
        "./assets/herosection/city.jpg"
    ];
    let currentImageIndex = 0;

    function updateHeroImage() {
        heroSection.style.backgroundImage = `url(${heroImages[currentImageIndex]})`;
        updateNavigationDots();
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        updateHeroImage();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + heroImages.length) % heroImages.length;
        updateHeroImage();
    }

    function updateNavigationDots() {
        const dots = document.querySelectorAll(".dot");
        dots.forEach((dot, index) => {
            if (index === currentImageIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    navigationDots.addEventListener("click", (event) => {
        if (event.target.classList.contains("dot")) {
            const slideIndex = parseInt(event.target.dataset.slide);
            currentImageIndex = slideIndex;
            updateHeroImage();
        }
    });

    // Ensure all hero images are initialized
    heroImages.forEach((image, index) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        dot.dataset.slide = index;
        navigationDots.appendChild(dot);
    });

    // Update navigation dots after initialization
    updateNavigationDots();

    // Initialize first image and start carousel
    updateHeroImage();
    setInterval(nextImage, 5000); // Change image every 5 seconds

    // Mock User Data
    const mockUsers = [
        {
            name: "Alice Wonderland",
            title: "Business Analytics Operator",
            image: "./assets/network/alice.jpg",
            motivation: "Passionate about leveraging data to drive strategic business decisions and optimize performance."
        },
        {
            name: "Bob The Builder",
            title: "Financial Law Regulator",
            image: "./assets/network/bob.jpg",
            motivation: "Dedicated to ensuring compliance and fostering integrity within the financial regulatory landscape."
        },
        {
            name: "Charlie Chaplin",
            title: "Quantum Computing Architect",
            image: "./assets/network/charlie.jpg",
            motivation: "Pioneering the next generation of computing through innovative quantum algorithms and system design."
        },
        {
            name: "Diana Prince",
            title: "Bio-Tech Innovation Specialist",
            image: "./assets/network/diane.jpg",
            motivation: "Driving advancements in biotechnology to develop life-changing solutions for global health challenges."
        },
        {
            name: "Eve Adams",
            title: "AI Ethics & Governance Lead",
            image: "./assets/network/eva.jpg",
            motivation: "Committed to developing ethical AI frameworks and ensuring responsible deployment of artificial intelligence."
        }
    ];

    // Mock Project Data
    const mockProjects = [
        {
            name: "Global Data Optimization Initiative",
            title: "Creative - Business Analytics Operator",
            image: "./assets/visual/data.png",
            description: "Led a cross-functional team to implement a novel data optimization strategy, resulting in a 20% improvement in operational efficiency and significant cost savings across international divisions."
        },
        {
            name: "Financial Regulatory Compliance Framework",
            title: "Financial Law Regulator",
            image: "./assets/visual/financial.jpg",
            description: "Designed and implemented a comprehensive regulatory compliance framework for a leading financial institution, ensuring adherence to evolving international financial laws and preventing potential penalties."
        },
        {
            name: "Quantum Algorithm for Drug Discovery",
            title: "Quantum Computing Architect",
            image: "./assets/visual/quantum.png",
            description: "Developed a groundbreaking quantum algorithm significantly accelerating the drug discovery process, reducing computational time by 50% for complex molecular simulations."
        },
        {
            name: "Sustainable Agriculture IoT Platform",
            title: "Bio-Tech Innovation Specialist",
            image: "./assets/visual/agri.jpg",
            description: "Pioneered an IoT platform for sustainable agriculture, integrating bio-sensors and AI to optimize crop yield and reduce water consumption by 30% for participating farms."
        }
    ];

    // Function to create a card element
    function createCard(item, type) {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <h3>${item.name}</h3>
            <p class="title">${item.title}</p>
            <p class="description">${item.motivation || item.description}</p>
        `;
        return card;
    }

    // Populate User Cards
    const userCardsContainer = document.getElementById("user-cards-container");
    mockUsers.forEach(user => {
        userCardsContainer.appendChild(createCard(user, "user"));
    });

    // Populate Project Cards
    const projectCardsContainer = document.getElementById("project-cards-container");
    mockProjects.forEach(project => {
        projectCardsContainer.appendChild(createCard(project, "project"));
    });

    // Carousel Dragging Functionality for Desktop
    function initCarousel(container) {
        let isDown = false;
        let startX;
        let scrollLeft;

        container.addEventListener('mousedown', (e) => {
            isDown = true;
            container.classList.add('active');
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;

            // Disable snapping while dragging for smoother movement
            container.style.scrollSnapType = 'none';
            container.style.scrollBehavior = 'auto';
        });

        window.addEventListener('mouseup', () => {
            if (isDown) {
                isDown = false;
                container.classList.remove('active');
                // Re-enable snapping
                container.style.scrollSnapType = 'x mandatory';
                container.style.scrollBehavior = 'smooth';
            }
        });

        container.addEventListener('mouseleave', () => {
            if (isDown) {
                isDown = false;
                container.classList.remove('active');
                container.style.scrollSnapType = 'x mandatory';
                container.style.scrollBehavior = 'smooth';
            }
        });

        container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            container.scrollLeft = scrollLeft - walk;
        });
    }

    // Initialize carousels
    initCarousel(userCardsContainer);
    initCarousel(projectCardsContainer);
});

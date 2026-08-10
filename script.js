
        // Dark Mode Toggle
        function toggleDarkMode() {
            document.body.classList.toggle("dark-mode");
        }

        // Collapsible Sections
        const coll = document.getElementsByClassName("collapsible");
        for (let i = 0; i < coll.length; i++) {
            coll[i].addEventListener("click", function () {
                this.classList.toggle("active");
                const content = this.nextElementSibling;
                if (content.style.display === "block") {
                    content.style.display = "none";
                } else {
                    content.style.display = "block";
                }
            });
        }

        // Variable to remember current active page
        let currentActiveSectionId = 'introduction';

        // Page Navigation Function (Shows only 1 section at a time)
        function showPage(sectionId, clickedLink) {
            currentActiveSectionId = sectionId;

            // Hide all sections
            const sections = document.querySelectorAll(".main section");
            sections.forEach(sec => {
                sec.classList.remove("active-section");
                sec.style.display = ""; // Reset inline display styles from search
            });

            // Show selected section
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add("active-section");
            }

            // Update Active Link in Navigation
            const navLinks = document.querySelectorAll(".sidebar .nav-link");
            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            if (clickedLink) {
                clickedLink.classList.add("active");
            }

            // Reset Search Bar input on page navigation
            document.getElementById("search-bar").value = "";
        }

        // Global Search across ALL sections
        function searchNotes() {
            const input = document.getElementById("search-bar").value.toLowerCase().trim();
            const sections = document.querySelectorAll(".main section");

            if (input === "") {
                // Restore single-page view mode when search input is empty
                sections.forEach(section => {
                    section.style.display = "";
                    if (section.id === currentActiveSectionId) {
                        section.classList.add("active-section");
                    } else {
                        section.classList.remove("active-section");
                    }
                });
                return;
            }

            // When searching, evaluate every section and display matches
            sections.forEach(section => {
                const text = section.innerText.toLowerCase();
                if (text.includes(input)) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }
            });
        }

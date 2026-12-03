/* ==========================================================================
   Manikandan M Portfolio Logic Script (script.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Page Preloader
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("fade-out");
            // Animate progress bars in about section after preloader fades
            triggerSkillsProgress();
        }, 1200); // Give 1.2s for preloader loading bar presentation
    });

    // 2. Custom Mouse Glow Position Tracker
    const mouseGlow = document.getElementById("mouseGlow");
    document.addEventListener("mousemove", (e) => {
        // Move glow centered to cursor
        mouseGlow.style.left = `${e.clientX}px`;
        mouseGlow.style.top = `${e.clientY}px`;
    });

    // 3. Automated Typewriter / Scrolling Highlight Animation
    // Target phrases specified by the user
    const phrases = ["Web designing", "UI UX designing"];
    const typewriterElement = document.getElementById("typewriter");
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Delete characters
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up when deleting
        } else {
            // Type characters
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Normal typing speed
        }

        // Handle typing sequence state switches
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Finished typing word, wait before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, transition to next word
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Small delay before next word starts
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typing effect loop
    typeEffect();

    // 4. Sticky Header Navigation on Scroll
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Handle Back-to-Top Button Visibility
        const scrollTopBtn = document.getElementById("scrollTopBtn");
        if (window.scrollY > 500) {
            scrollTopBtn.style.opacity = "1";
            scrollTopBtn.style.pointerEvents = "auto";
        } else {
            scrollTopBtn.style.opacity = "0";
            scrollTopBtn.style.pointerEvents = "none";
        }
        
        // Track active section and update navbar links
        trackActiveSection();
        // Update scroll progress bar width
        updateScrollProgressBar();
    });

    // 5. Scroll Progress Bar Update
    function updateScrollProgressBar() {
        const scrollBar = document.getElementById("scrollBar");
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolledPercentage = (window.scrollY / windowHeight) * 100;
        scrollBar.style.width = `${scrolledPercentage}%`;
    }

    // 6. Navigation Track Active Section on Scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    function trackActiveSection() {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 150; // offset header height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute("id");
            }
        });
        
        // Update nav links classes
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    }

    // 7. Responsive Mobile Hamburger Menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        mobileMenu.classList.toggle("active");
        
        // Disable body scroll when menu open
        if (mobileMenu.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    });

    // Close mobile menu on clicking any navigation link
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            mobileMenu.classList.remove("active");
            document.body.style.overflow = "auto";
        });
    });

    // 8. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll(
        ".scroll-reveal-fade, .scroll-reveal-scale, .scroll-reveal-left, .scroll-reveal-right"
    );

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                
                // If it's a progress panel, trigger loading progress animation
                if (entry.target.classList.contains("about-skills-panel")) {
                    triggerSkillsProgress();
                }
                
                // Optional: Unobserve after revealing to perform once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Trigger when 15% of element is in view
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Skill Progress Bar Trigger Function
    function triggerSkillsProgress() {
        const progressBars = document.querySelectorAll(".progress-bar");
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute("data-width");
            bar.style.width = targetWidth;
        });
    }

    // 9. Portfolio Projects Categorized Filtering
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Reset active button class
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                if (filterValue === "all" || category === filterValue) {
                    // Show matching card
                    card.style.display = "block";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    // Hide other cards
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.8)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 400); // match styles.css transition-normal
                }
            });
        });
    });

    // 10. Contact Form Interactive Feedback
    const contactForm = document.getElementById("contactForm");
    const formSubmitBtn = document.getElementById("formSubmitBtn");
    const submitBtnText = formSubmitBtn.querySelector("span");
    const submitBtnIcon = formSubmitBtn.querySelector("i");

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Check validation
        if (contactForm.checkValidity()) {
            const formName = document.getElementById("formName").value;
            const formEmail = document.getElementById("formEmail").value;
            const formSubject = document.getElementById("formSubject").value;
            const formMessage = document.getElementById("formMessage").value;

            // Animate button to sending state
            formSubmitBtn.disabled = true;
            submitBtnText.textContent = "Sending Message...";
            submitBtnIcon.className = "bx bx-loader-alt bx-spin";

            setTimeout(async () => {
                try {
                    // Store form data in localStorage
                    const formData = {
                        id: Date.now(),
                        name: formName,
                        email: formEmail,
                        subject: formSubject,
                        message: formMessage,
                        timestamp: new Date().toLocaleString(),
                        date: new Date().toISOString()
                    };

                    // Get existing submissions
                    let submissions = JSON.parse(localStorage.getItem("portfolioSubmissions")) || [];
                    submissions.push(formData);
                    localStorage.setItem("portfolioSubmissions", JSON.stringify(submissions));

                    // Try to send to backend (optional - if you have a backend)
                    try {
                        await fetch("https://your-backend-api.com/api/contact", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(formData)
                        });
                    } catch (error) {
                        console.log("Backend not configured - data saved locally");
                    }

                    // Success state transitions
                    formSubmitBtn.classList.add("success");
                    submitBtnText.textContent = "Message Sent!";
                    submitBtnIcon.className = "bx bx-check";

                    // Hide form and show success message
                    document.getElementById("contactForm").style.display = "none";
                    const successMsg = document.getElementById("successMessage");
                    successMsg.style.display = "block";
                    
                    const successDetails = document.getElementById("successDetails");
                    successDetails.innerHTML = `
                        <strong>Thank you, ${formName}!</strong><br>
                        Your message has been received and will be stored.<br>
                        <em>Confirmation sent to: ${formEmail}</em><br>
                        <small>Submitted at: ${formData.timestamp}</small>
                    `;

                    // Revert button state after 5 seconds
                    setTimeout(() => {
                        formSubmitBtn.disabled = false;
                        formSubmitBtn.classList.remove("success");
                        submitBtnText.textContent = "Send Message";
                        submitBtnIcon.className = "bx bx-paper-plane form-icon-animation";
                    }, 5000);

                } catch (error) {
                    console.error("Error storing form data:", error);
                }
            }, 1800);
        }
    });

    // 11. Resume Download Click Simulation
    const downloadResumeBtn = document.getElementById("downloadResumeBtn");
    downloadResumeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        
        // Visual download loading states
        const btnText = downloadResumeBtn.innerHTML;
        downloadResumeBtn.style.pointerEvents = "none";
        downloadResumeBtn.innerHTML = "Downloading... <i class='bx bx-loader-alt bx-spin'></i>";
        
        setTimeout(() => {
            downloadResumeBtn.innerHTML = "Resume Downloaded! <i class='bx bx-check'></i>";
            downloadResumeBtn.style.background = "linear-gradient(135deg, #00e676 0%, #00b0ff 100%)";
            
            // Create a mock download link for UX purposes
            const mockFileContent = `MANIKANDAN M - RESUME
-------------------------------------
Contact: +91 8754408757 | Thoothukudi - 628002, Tamil Nadu, India
Email: mk5832621@gmail.com
LinkedIn: https://www.linkedin.com/in/manikandan1055bb
GitHub: https://github.com/Mk5832621

ABOUT ME
Passionate Electronic Communication Engineering student with skills in UI/UX design and a strong foundation in web designing. My experience with tools like Figma complements my ability to create engaging user experiences. I thrive in collaborative environments, leveraging my strong communication and problem-solving skills to contribute effectively to team projects.

EDUCATION
- Bachelor's Degree: B.E. Electronics and Communication Engineering (2023 - 2027)
  PSN College of Engineering and Technology, Tirunelveli
  (Gaining knowledge in electronics, communications systems, and developing interests in UI/UX design, web design, and front-end development)
- School Career (+1 & +2) (2020 - 2023)
  St.Fr.Xavier's Higher Secondary School, Thoothukudi
  (Focus on Mathematics, Physics, Chemistry, and Computer-related fundamentals)

SKILLS
- UI/UX Designing
- Web Designing (HTML, CSS, JS)
- Wireframing & Prototyping
- Figma & Canva
- Adobe Photoshop
- Gen AI

CERTIFICATIONS
- Ascentia Training & Placement, Thoothukudi:
  * Web Designing (HTML, CSS, JS, and responsive web design)
  * UI/UX Designing (Wireframing, prototyping, usability testing, Figma)
- PSN College of Engineering and Technology, Tirunelveli:
  * NPTEL (Cyber Security) (Network security, cryptography, malware, security practices)
  * Spoken Tutorial (Technical communication and practical concept learning)

PROJECTS
- Amazon Store (Clone) with Web Designing Project:
  Worked on developing an e-commerce website clone, designing responsive pages in HTML/CSS/JS, product listings, banners, and layout interactions.
- Flipkart (Clone) with UI/UX Designing Project:
  Designed a Flipkart-inspired mobile and web interface prototype in Figma focused on wireframes, user flows, accessibility, and consistency.
`;
            const blob = new Blob([mockFileContent], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Manikandan_M_Resume.txt";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            setTimeout(() => {
                downloadResumeBtn.innerHTML = btnText;
                downloadResumeBtn.style.pointerEvents = "auto";
                downloadResumeBtn.style.background = ""; // Reset inline styling
            }, 3000);
            
        }, 1500);
    });

});

// ===== FORM SUBMISSION MANAGEMENT FUNCTIONS =====

function resetForm() {
    document.getElementById("contactForm").style.display = "block";
    document.getElementById("successMessage").style.display = "none";
    document.getElementById("contactForm").reset();
}

function viewSubmissions() {
    const submissions = JSON.parse(localStorage.getItem("portfolioSubmissions")) || [];
    const container = document.getElementById("submissionsContainer");
    
    if (submissions.length === 0) {
        container.innerHTML = '<p class="no-submissions">No submissions yet</p>';
        return;
    }

    let html = '<table class="submissions-table"><thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th><th>Action</th></tr></thead><tbody>';
    
    submissions.forEach((submission, index) => {
        html += `
            <tr>
                <td>${submission.name}</td>
                <td>${submission.email}</td>
                <td>${submission.subject}</td>
                <td><div class="message-preview">${submission.message}</div></td>
                <td>${submission.timestamp}</td>
                <td>
                    <button class="delete-submission-btn" onclick="deleteSubmission(${submission.id})" title="Delete this submission">
                        <i class='bx bx-trash'></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function showSubmissionsModal() {
    viewSubmissions();
    document.getElementById("submissionsModal").style.display = "flex";
}

function closeSubmissionsModal() {
    document.getElementById("submissionsModal").style.display = "none";
}

function downloadAsExcel() {
    const submissions = JSON.parse(localStorage.getItem("portfolioSubmissions")) || [];
    
    if (submissions.length === 0) {
        alert("No submissions to download");
        return;
    }

    // Create CSV content
    let csv = "Name,Email,Subject,Message,Date\n";
    submissions.forEach(submission => {
        const message = submission.message.replace(/"/g, '""').replace(/\n/g, " ");
        csv += `"${submission.name}","${submission.email}","${submission.subject}","${message}","${submission.timestamp}"\n`;
    });

    // Create blob and download
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `portfolio-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}

function deleteSubmission(submissionId) {
    // Confirm deletion
    if (!confirm("Are you sure you want to delete this submission?")) {
        return;
    }

    // Get submissions from localStorage
    let submissions = JSON.parse(localStorage.getItem("portfolioSubmissions")) || [];
    
    // Filter out the submission with matching id
    submissions = submissions.filter(sub => sub.id !== submissionId);
    
    // Save updated submissions
    localStorage.setItem("portfolioSubmissions", JSON.stringify(submissions));
    
    // Refresh the table display
    viewSubmissions();
    
    // Show confirmation message
    console.log("Submission deleted successfully");
}

function refreshSubmissions() {
    // Show loading state
    const container = document.getElementById("submissionsContainer");
    container.innerHTML = '<p class="loading-submissions"><i class="bx bx-loader-alt bx-spin"></i> Refreshing...</p>';
    
    // Simulate a short delay for visual feedback
    setTimeout(() => {
        viewSubmissions();
    }, 500);
}

// Event listeners for submission management
document.addEventListener("DOMContentLoaded", () => {
    const viewSubmissionsBtn = document.getElementById("viewSubmissionsBtn");
    if (viewSubmissionsBtn) {
        viewSubmissionsBtn.addEventListener("click", showSubmissionsModal);
    }

    // Close modal when clicking outside
    const modal = document.getElementById("submissionsModal");
    if (modal) {
        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeSubmissionsModal();
            }
        });
    }
});

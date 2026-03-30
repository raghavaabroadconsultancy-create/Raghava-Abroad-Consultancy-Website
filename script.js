document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth Scroll for main navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // BROWSER BACK BUTTON LOGIC
    window.addEventListener('popstate', function(event) {
        // If the user clicks "Back" and we are in full-page view, close it
        if (!document.getElementById('full-page-view').classList.contains('d-none')) {
            closeFullPageUI();
        }
    });

    // Form Submission (Web3Forms Integration)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            const btn = contactForm.querySelector('button');
            const originalBtnText = btn.innerHTML;
            btn.innerHTML = "Sending...";
            btn.disabled = true;

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let res = await response.json();

                if (response.status == 200) {
                    alert("Message sent successfully ✅");
                    contactForm.reset();
                } else {
                    alert(res.message || "Something went wrong ❌");
                }
            })
            .catch(() => {
                alert("Error sending message ❌");
            })
            .finally(() => {
                btn.innerHTML = "Submit Application";
                btn.disabled = false;
            });
        });
    }
});

const countryTemplate = (data) => `
    <div class="animate__animated animate__fadeIn">
        <div class="row">
            <div class="col-lg-8">
                <h1 class="display-4 fw-bold text-primary-color mb-4">Study in ${data.name}</h1>
                <img src="${data.img}" class="img-fluid rounded-4 mb-5 shadow w-100" style="max-height: 400px; object-fit: cover;">
                
                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-question-circle text-primary me-2"></i> Why ${data.name}?</h3>
                    <p class="lead text-muted">${data.why}</p>
                </div>

                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-graduation-cap text-primary me-2"></i> Top Recommended Courses</h3>
                    <div class="row">
                        ${data.courses.map(c => `<div class="col-md-6 mb-2"><div class="p-3 bg-light rounded"><i class="fas fa-check-circle text-success me-2"></i> ${c}</div></div>`).join('')}
                    </div>
                    <p class="mt-3 text-muted">These programs are highly sought after by international employers and offer excellent post-graduation work opportunities.</p>
                </div>

                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-wallet text-primary me-2"></i> Comprehensive Cost Analysis</h3>
                    <div class="p-4 border-start border-primary border-4 bg-light">
                        <p class="mb-2"><strong>Tuition Fees:</strong> ${data.cost_tuition}</p>
                        <p class="mb-0"><strong>Living Expenses:</strong> ${data.cost_living}</p>
                    </div>
                </div>

                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-calendar-alt text-primary me-2"></i> Popular Intakes</h3>
                    <p>${data.intakes}</p>
                    <div class="alert alert-info py-2 small">Note: We recommend starting your application at least 6 months before the intake date.</div>
                </div>

                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-file-signature text-primary me-2"></i> Visa & Documentation Process</h3>
                    <p>${data.visa}</p>
                </div>

                <div class="content-section mb-5">
                    <h3 class="fw-bold mb-3"><i class="fas fa-briefcase text-primary me-2"></i> Post-Study Work Opportunities</h3>
                    <p>${data.work}</p>
                </div>

                <div class="text-center py-5">
                    <button class="btn btn-primary-custom btn-lg px-5" onclick="closeAndContact()">Speak with ${data.name} Expert Now <i class="fas fa-comments ms-2"></i></button>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="sticky-top" style="top: 100px;">
                    <div class="card border-0 shadow-sm p-4 bg-primary-color text-white rounded-4">
                        <h4>Free ${data.name} Assessment</h4>
                        <p class="small opacity-75">Submit your profile (GPA, Test Scores) for a detailed university shortlisting within 24 hours.</p>
                        <button class="btn btn-light w-100 fw-bold" onclick="closeAndContact()">Apply Now</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

const dynamicData = {
    usa: {
        name: "USA",
        img: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=800",
        why: "The USA is home to the world's most prestigious universities (Ivy Leagues and top public research institutes). It offers the most flexible education system, allowing students to explore various fields before specializing.",
        courses: ["Computer Science (AI/ML Focus)", "MBA & Finance", "Data Science & Business Analytics", "Public Health", "Mechanical & Aerospace Engineering"],
        cost_tuition: "$25,000 - $55,000 USD per year (varies by public vs private institutions).",
        cost_living: "$12,000 - $18,000 USD per year depending on the state and lifestyle.",
        intakes: "Fall (August) is the primary intake with maximum scholarship opportunities. Spring (January) is the secondary intake.",
        visa: "Requires an F-1 Student Visa. The process involves securing an I-20 from the university, paying the SEVIS fee, and a mandatory face-to-face interview at the US Consulate.",
        work: "F-1 students get 12 months of OPT (Optional Practical Training). STEM degree students get an additional 24-month extension, totaling 3 years of work authorization."
    },
    uk: {
        name: "United Kingdom",
        img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800",
        why: "The UK offers world-renowned degrees that are typically shorter (1-year Masters), helping you save on tuition and living costs while entering the workforce faster.",
        courses: ["Business Analytics & Management", "Law (LLM)", "Architecture & Design", "Medicine & Healthcare", "Civil Engineering"],
        cost_tuition: "£14,000 - £35,000 per year for international students.",
        cost_living: "£12,000 - £15,000 per year (Higher in London, lower in other regions).",
        intakes: "September/October (Major intake) and January/February (Secondary intake).",
        visa: "Operates on a Student Route (Points-Based System). Requires a CAS (Confirmation of Acceptance for Studies) from a licensed sponsor.",
        work: "The Graduate Route allows students to stay and work in the UK for 2 years (3 years for PhD) after finishing their course without a sponsor."
    },
    canada: {
        name: "Canada",
        img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800",
        why: "Canada is recognized globally for its high quality of life, multicultural environment, and very straightforward immigration pathways for international graduates.",
        courses: ["Project Management", "Cybersecurity & IT", "Nursing & Healthcare Admin", "Supply Chain & Logistics", "Hospitality Management"],
        cost_tuition: "CAD 18,000 - 38,000 per year for universities; CAD 15,000 for colleges.",
        cost_living: "CAD 20,635 (as per new GIC requirements) per year for living expenses.",
        intakes: "September (Major), January (Winter), and May (Summer).",
        visa: "Study Permit. Students from India can apply through the SDS (Student Direct Stream) for faster processing with proof of GIC and tuition payment.",
        work: "Eligible for a Post-Graduation Work Permit (PGWP) for up to 3 years. This experience helps in applying for Permanent Residency (PR) through Express Entry."
    },
    germany: {
        name: "Germany",
        img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800",
        why: "Germany is a global engineering powerhouse. Public universities offer 'Zero' or very low tuition fees, making it the most affordable destination for high-quality technical education.",
        courses: ["Automotive Engineering", "Renewable Energy & Sustainability", "Robotics & Automation", "Data Science", "International Business"],
        cost_tuition: "Public Universities: €0 - €1,500 (Admin fees). Private: €10,000 - €20,000.",
        cost_living: "€11,208 per year must be deposited into a 'Blocked Account' to prove financial stability.",
        intakes: "Winter (October - Major) and Summer (April - Secondary).",
        visa: "Requires a National Student Visa. Key documents include the APS certificate (for Indian students) and Blocked Account confirmation.",
        work: "Students can work 140 full days per year. After graduation, you get an 18-month Job Seeker Visa to find a job related to your field."
    },
    australia: {
        name: "Australia",
        img: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800",
        why: "Australia provides a high standard of living, beautiful climate, and top-tier research facilities. Its degrees are recognized by employers worldwide.",
        courses: ["Professional Accounting", "Nursing & Midwifery", "Cyber Security", "Social Work", "Construction Management"],
        cost_tuition: "AUD 30,000 - 50,000 per year depending on the university rank.",
        cost_living: "AUD 24,505 per year as recommended by the government.",
        intakes: "February (Primary) and July (Secondary). Some universities offer a November intake.",
        visa: "Student Visa (Subclass 500). Requires meeting the GTE (Genuine Temporary Entrant) criteria and English proficiency (IELTS/PTE).",
        work: "Post-Study Work Visa (Subclass 485) allows graduates to work for 2 to 4 years depending on their degree and location."
    },
    service_admission: {
        title: "University Admission Process",
        content: `
            <h2 class="text-primary-color fw-bold">Our Step-by-Step Admission Strategy</h2>
            <p class="lead text-muted">Securing an admit requires more than just high grades; it requires a strategic application.</p>
            <div class="row g-4 mt-4">
                <div class="col-md-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-search-location me-2"></i> 1. Smart Shortlisting</h5>
                        <p class="small">We don't just pick names. We analyze your GPA, backlogs, and GRE/GMAT/IELTS scores to find 'Dream', 'Reach', and 'Safe' universities that fit your budget.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-edit me-2"></i> 2. Document Editing</h5>
                        <p class="small">Our experts help you draft a compelling Statement of Purpose (SOP). We provide templates and review your Resume and Letters of Recommendation (LOR) to ensure they stand out.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-paper-plane me-2"></i> 3. Application Audit</h5>
                        <p class="small">We double-check every detail before final submission to avoid technical errors that lead to rejections. We handle all communication with the university on your behalf.</p>
                    </div>
                </div>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Start My Application Today</button></div>`
    },
    service_visa: {
        title: "Visa Documentation & Training",
        content: `
            <h2 class="text-primary-color fw-bold">Achieving a 100% Visa Success Rate</h2>
            <p class="text-muted">The visa interview is the final hurdle. We make sure you are prepared for every possible question.</p>
            <div class="bg-light p-4 rounded mb-4">
                <h5 class="fw-bold">How we assist:</h5>
                <ul class="list-group list-group-flush bg-transparent">
                    <li class="list-group-item bg-transparent border-0"><i class="fas fa-check text-success me-2"></i> <strong>Financial Documentation:</strong> Guidance on showing funds, education loans, and liquid assets in the format required by the embassy.</li>
                    <li class="list-group-item bg-transparent border-0"><i class="fas fa-check text-success me-2"></i> <strong>Form Assistance:</strong> Error-free filling of DS-160 (USA), CAS review (UK), and VFS appointments.</li>
                    <li class="list-group-item bg-transparent border-0"><i class="fas fa-check text-success me-2"></i> <strong>Mock Interviews:</strong> Multiple one-on-one sessions to build confidence and refine your answers about your career goals and university choice.</li>
                </ul>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Book a Mock Interview</button></div>`
    },
    service_test: {
        title: "Test Preparation (IELTS/PTE/Duolingo)",
        content: `
            <h2 class="text-primary-color fw-bold">Score Higher with Expert Training</h2>
            <p>English proficiency is mandatory for almost all top destinations. Our training is focused on results.</p>
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <div class="p-4 border rounded h-100 shadow-sm">
                        <h5 class="fw-bold">IELTS/PTE Coaching</h5>
                        <p class="small">Interactive sessions covering Reading, Writing, Listening, and Speaking. We provide 10+ full-length mock tests to track your progress.</p>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="p-4 border rounded h-100 shadow-sm">
                        <h5 class="fw-bold">Duolingo Support</h5>
                        <p class="small">The fastest and most affordable test option. We provide specific tips to master the adaptive nature of the Duolingo English Test (DET).</p>
                    </div>
                </div>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Join Free Demo Class</button></div>`
    },
    service_scholarship: {
        title: "Scholarship Support",
        content: `
            <h2 class="text-primary-color fw-bold">Reducing Your Financial Burden</h2>
            <p>We believe financial constraints shouldn't stop talent. We actively look for ways to lower your costs.</p>
            <div class="row g-3">
                <div class="col-md-6"><div class="p-3 border rounded bg-white shadow-sm"><strong>University Merit Scholarships:</strong> Automatic consideration based on your GPA and scores.</div></div>
                <div class="col-md-6"><div class="p-3 border rounded bg-white shadow-sm"><strong>External Grants:</strong> Helping you apply for country-specific scholarships like Chevening or DAAD.</div></div>
                <div class="col-md-6"><div class="p-3 border rounded bg-white shadow-sm"><strong>Application Fee Waivers:</strong> We provide codes to waive off $50-$150 application fees at partner universities.</div></div>
                <div class="col-md-6"><div class="p-3 border rounded bg-white shadow-sm"><strong>Assistantships:</strong> Guidance on applying for TA/RA roles during your studies.</div></div>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Check My Eligibility</button></div>`
    },
    service_career: {
        title: "Career Counseling",
        content: `
            <h2 class="text-primary-color fw-bold">Aligning Education with Market Demand</h2>
            <p>Choosing the wrong course can be a costly mistake. Our mentorship helps you find the 'Right Fit'.</p>
            <div class="p-4 border-start border-4 border-primary bg-light">
                <p>We analyze <strong>Global Job Market Trends (2025-2030)</strong> to suggest courses in high-demand fields like Sustainability, AI, Healthcare, and FinTech. We focus on the Return on Investment (ROI) – calculating how soon your salary can cover your education costs.</p>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Talk to a Mentor</button></div>`
    },
    service_travel: {
        title: "Pre-Departure & Travel Assistance",
        content: `
            <h2 class="text-primary-color fw-bold">A Seamless Transition to Your New Home</h2>
            <p>Our job doesn't end with your visa. We ensure you land safely and comfortably.</p>
            <ul class="list-group list-group-flush mb-4 shadow-sm">
                <li class="list-group-item"><i class="fas fa-plane-departure text-primary me-2"></i> <strong>Travel Booking:</strong> Student discounted airfares and extra baggage allowance deals.</li>
                <li class="list-group-item"><i class="fas fa-home text-primary me-2"></i> <strong>Accommodation:</strong> Safe and affordable housing options (on-campus or off-campus) near your university.</li>
                <li class="list-group-item"><i class="fas fa-exchange-alt text-primary me-2"></i> <strong>Forex & SIM:</strong> Assistance with multi-currency cards and local SIM card activation.</li>
                <li class="list-group-item"><i class="fas fa-users text-primary me-2"></i> <strong>Networking:</strong> Connecting you with seniors already studying in your chosen city.</li>
            </ul>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Explore Accommodation</button></div>`
    },
    service_loan: {
        title: "Education Loan Assistance",
        content: `
            <h2 class="text-primary-color fw-bold">Complete Financial Funding Support</h2>
            <p class="lead text-muted">We understand that financing is a major part of your study abroad journey. Our experts provide full assistance in securing the best loan options.</p>
            <div class="row g-4 mt-4">
                <div class="col-md-6">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-university me-2"></i> 1. Bank Selection</h5>
                        <p class="small">We have tie-ups with leading nationalized banks (SBI, BoB), private banks (ICICI, Axis), and specialized NBFCs (HDFC Credila, Auxilo) to get you the lowest interest rates.</p>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-file-invoice-dollar me-2"></i> 2. Documentation Help</h5>
                        <p class="small">From gathering KYC documents to verifying property papers for secured loans, we manage the paperwork to ensure high approval chances.</p>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-shield-alt me-2"></i> 3. Secured & Unsecured Loans</h5>
                        <p class="small">Whether you have collateral or not, we help you find the right product. We specialize in unsecured loans (no property required) for top-ranked global universities.</p>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white">
                        <h5 class="fw-bold text-primary"><i class="fas fa-check-double me-2"></i> 4. End-to-End Assistance</h5>
                        <p class="small">Our team follows up with the bank managers daily to ensure your loan is sanctioned and disbursed in time for your visa and fee deadlines.</p>
                    </div>
                </div>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom" onclick="closeAndContact()">Apply for Loan Support</button></div>`
    },
    full_process: {
        title: "Our Detailed 8-Step Roadmap to Success",
        content: `
            <div class="row g-4">
                <div class="col-md-6">
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 1: In-depth Consultation</h5>
                        <p class="text-muted">A personalized 1-on-1 meeting where we understand your academic background and career goals.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 2: Profile Evaluation & Gap Analysis</h5>
                        <p class="text-muted">We vet your academic history and identify any gaps. We suggest test preparation (IELTS/GRE) to strengthen your profile.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 3: Strategic University Selection</h5>
                        <p class="text-muted">We shortlist 5-10 universities based on ranking, tuition fees, and post-study work possibilities.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 4: Professional Application Filing</h5>
                        <p class="text-muted">Our documentation team helps you create high-impact SOPs, LORs, and Resumes.</p>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 5: Securing the Offer & Scholarship</h5>
                        <p class="text-muted">We track your application daily and assist in securing scholarships once the offer arrives.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 6: Expert Visa Processing</h5>
                        <p class="text-muted">We help with financial document verification, loan assistance, and rigorous mock interview training.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 7: Pre-Departure Masterclass</h5>
                        <p class="text-muted">We brief you on international laws, student part-time work limits, and packing essentials.</p>
                    </div>
                    <div class="mb-5 p-3 border-bottom">
                        <h5 class="text-primary fw-bold">Step 8: Arrival & Global Support</h5>
                        <p class="text-muted">Our support continues after you land with airport pickup and local banking assistance.</p>
                    </div>
                </div>
            </div>
            <div class="text-center mt-5"><button class="btn btn-primary-custom btn-lg" onclick="closeAndContact()">Start My Step-1 Today</button></div>`
    }
};

/**
 * SHOW FULL PAGE FUNCTION
 */
function showFullPage(key) {
    const data = dynamicData[key];
    const container = document.getElementById('full-page-content');
    
    if (key === 'usa' || key === 'uk' || key === 'canada' || key === 'australia' || key === 'germany') {
        container.innerHTML = countryTemplate(data);
    } else {
        container.innerHTML = `
            <div class="animate__animated animate__fadeIn">
                <h1 class="display-5 fw-bold text-primary-color mb-4">${data.title}</h1>
                <div class="content-area">${data.content}</div>
            </div>
        `;
    }

    // Hide main, show detail
    document.getElementById('main-content').classList.add('d-none');
    document.getElementById('full-page-view').classList.remove('d-none');
    window.scrollTo(0,0);

    // Push state to browser history
    history.pushState({view: 'detail', key: key}, data.name || data.title, "");
}

/**
 * CLOSE FULL PAGE LOGIC
 */
function closeFullPageUI() {
    document.getElementById('full-page-view').classList.add('d-none');
    document.getElementById('main-content').classList.remove('d-none');
}

// Function called by the manual "Back" button in HTML
function closeFullPage() {
    history.back(); // This triggers the 'popstate' listener
}

function closeAndContact() {
    // We go back to home first
    if (!document.getElementById('full-page-view').classList.contains('d-none')) {
        history.back();
    }
    
    // Smooth scroll to contact section
    setTimeout(() => {
        const contactSection = document.getElementById('contact');
        window.scrollTo({
            top: contactSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }, 300);
}
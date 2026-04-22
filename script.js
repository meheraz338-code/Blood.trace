document.addEventListener("DOMContentLoaded", () => {
    const dropdown = document.getElementById("bloodDropdown");
    const selected = dropdown.querySelector(".dropdown-selected");
    const selectedText = document.getElementById("selected-text");
    const options = dropdown.querySelectorAll(".dropdown-item");
    const hiddenInput = document.getElementById("blood_input");

    // ড্রপডাউন ওপেন/ক্লোজ করা
    selected.addEventListener("click", () => {
        dropdown.classList.toggle("active");
    });

    // কোনো অপশন সিলেক্ট করলে যা হবে
    options.forEach(option => {
        option.addEventListener("click", () => {
            const value = option.getAttribute("data-value");
            selectedText.innerText = value;
            hiddenInput.value = value;

            // সিলেক্ট করার পর ড্রপডাউন বন্ধ করা
            dropdown.classList.remove("active");
        });
    });

    // ড্রপডাউনের বাইরে ক্লিক করলে সেটি বন্ধ হয়ে যাবে
    document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove("active");
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    // ফর্মটি সিলেক্ট করা
    const authForm = document.querySelector(".auth-form");

    if (authForm) {
        authForm.addEventListener("submit", function (event) {
            event.preventDefault(); // ফর্মের ডিফল্ট রিলোড বন্ধ করা

            // ইনপুট ভ্যালুগুলো নেওয়া
            const phoneInput = this.querySelector('input[type="tel"]');
            const passwordInput = this.querySelector('input[type="password"]');
            const submitBtn = this.querySelector('.btn-submit-auth');

            const phoneValue = phoneInput.value.trim();
            const passwordValue = passwordInput.value.trim();

            // বাংলাদেশি মোবাইল নম্বর চেক করার Regex (01 দিয়ে শুরু এবং ১১ ডিজিট)
            const phoneRegex = /^01[3-9]\d{8}$/;

            // ১. মোবাইল নম্বর ভ্যালিডেশন
            if (!phoneRegex.test(phoneValue)) {
                alert("দয়া করে সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।");
                phoneInput.style.borderColor = "var(--primary-red)";
                phoneInput.focus();
                return; // ভুল হলে এখানেই থেমে যাবে
            } else {
                phoneInput.style.borderColor = "var(--glass-border)"; // ঠিক থাকলে বর্ডার নরমাল হবে
            }

            // ২. পাসওয়ার্ড ভ্যালিডেশন
            if (passwordValue.length < 6) {
                alert("পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।");
                passwordInput.style.borderColor = "var(--primary-red)";
                passwordInput.focus();
                return;
            } else {
                passwordInput.style.borderColor = "var(--glass-border)";
            }

            // ৩. সব ঠিক থাকলে সাবমিট অ্যানিমেশন
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> প্রসেসিং...';
            submitBtn.style.opacity = "0.8";
            submitBtn.disabled = true;

            // ডাটাবেসে সেভ হওয়ার একটি ডেমো সময় নেওয়া (২ সেকেন্ড)
            setTimeout(() => {
                alert("অভিনন্দন! Blood Trace-এ আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।");
                window.location.href = "index.html"; // সফল হলে হোমপেজে পাঠিয়ে দেবে
            }, 2000);
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // ১. Smooth Scrolling (স্মুথ স্ক্রলিং)
    // ==========================================
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            // শুধু হ্যাশ (#) থাকলে বা অন্য পেজের লিংক হলে ইগনোর করবে
            const targetId = this.getAttribute("href");
            if (targetId === "#" || targetId.includes(".html")) return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault(); // ডিফল্ট লাফিয়ে যাওয়া বন্ধ করা

                // হেডারের হাইট অনুযায়ী একটু জায়গা ছেড়ে স্ক্রল করা (যাতে হেডারের নিচে সেকশন ঢাকা না পড়ে)
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ==========================================
    // ২. Active Menu Highlight (অ্যাক্টিভ লিংক)
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // স্ক্রল পজিশন চেক করা
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });
});
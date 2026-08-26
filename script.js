// =========================
// LEARN MORE BUTTON
// =========================

const learnMoreBtn = document.getElementById("learnMoreBtn");

learnMoreBtn.addEventListener("click", function () {

    const aboutSection = document.getElementById("about");

    aboutSection.scrollIntoView({
        behavior: "smooth"
    });

});
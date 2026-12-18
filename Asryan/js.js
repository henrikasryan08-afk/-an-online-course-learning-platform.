const translations = {
    hy: {
        title: "Բարի գալուստ",
        subtitle: "Սովորիր մեզ հետ",
        courses: "Դասընթացներ",
        about: "Մեր մասին",
        contact: "Կապ մեզ հետ"
    },
    en: {
        title: "Welcome",
        subtitle: "Learn with us",
        courses: "Courses",
        about: "About us",
        contact: "Contact us"
    }
};

function changeLanguage(lang) {
    document.querySelectorAll("[data-lang]").forEach(element => {
        let key = element.dataset.lang;
        element.textContent = translations[lang][key];
    });
}
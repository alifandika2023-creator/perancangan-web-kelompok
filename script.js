const orangutans = [
    {
        name: "Krismon",
        gender: "Male",
       img: "krismon.jpg"
    },
    {
        name: "Lauser",
        gender: "Male",
        img: "images/lauser.jpg"
    },
    {
        name: "Fahzren",
        gender: "Male",
        img: "images/fahzren.jpg"
    },
    {
        name: "Dina",
        gender: "Female",
        img: "images/dina.jpg"
    },
    {
        name: "Lewis",
        gender: "Male",
        img: "images/lewis.jpg"
    },
    {
        name: "Dek Nong",
        gender: "Female",
        img: "images/deknong.jpg"
    }
];

// 🔥 teks khusus semua orangutan
const customText = {
    "Krismon": "Krismon was rescued from his previous illegal owner back in 2016, he had spend 19 years in a cage barely bigger than his body.",

    "Lauser": "Leuser was originally confiscated in 2004 as an illegal pet, when aged around 4 years old.",

    "Fahzren": "Fahzren was illegally smuggled to Malaysia when an infant, and grew up performing in ‘animal shows’.",

    "Dina": "Dina, the youngest of the orangutans at Orangutan Haven, was confiscated as an illegal pet in 2016. She is blind due to a brain infection when she was very young.",

    "Lewis": "Lewis was captured and rescued from a human-wildlife conflict incident in 2016, after he was shot at by local farmers. He is blind as a result of his injuries.",

    "Dek Nong": "Dek Nong was rescued from being kept illegally as a pet. She arrived at the SOCP in 2007. She suffers from a problem with her joints that would make it unlikely she would survive on her own in the wild."
};

const container = document.getElementById("container");

// buat card
orangutans.forEach((o, index) => {

    let extraText = customText[o.name] || o.date;

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${o.img}" class="gambar">
        <h3 class="nama">${o.name}</h3>
        <p class="gender">${o.gender}</p>
        <p class="extra">${extraText}</p>
    `;

    // klik pindah ke detail page
    card.onclick = () => {
        window.location.href = `detail.html?id=${index}`;
    };

    container.appendChild(card);
});
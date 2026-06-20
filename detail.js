const orangutans = [
    {
        name: "Krismon",
        gender: "Male",
        date: "May 30th, 2016",
        condition: "Trauma and physical weakness"
    },
    {
        name: "Lauser",
        gender: "Male",
        date: "February 20th, 2004",
        condition: "Blind"
    },
    {
        name: "Fahzren",
        gender: "Male",
        date: "9 October 2013",
        condition: "Already adult and too used to people"
    },
    {
        name: "Dina",
        gender: "Female",
        date: "July 27th, 2016",
        condition: "Blind"
    },
    {
        name: "Lewis",
        gender: "Male",
        date: "August 30th, 2016",
        condition: "Blind"
    },
    {
        name: "Dek Nong",
        gender: "Female",
        date: "September 7th, 2007",
        condition: "Arthritic problems"
    }
];

// ambil id dari URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const descData = {
    "Krismon": `Krismon was confiscated in 2016 as an illegal pet. He had been kept for 19 years in a metal cage only slightly larger than his body. We know he spent 19 years there because his name is short for ‘Krisis Moneter’, or Monetary Crisis, which was in 1997 in Indonesia. After all those years, the door that he entered the cage through was no longer big enough for him, meaning the cage had to be dismantled around him to get him out.`
};

const data = orangutans[id];

document.getElementById("nama").innerText = data.name;
document.getElementById("gender").innerText = data.gender;
document.getElementById("date").innerText = data.date;
document.getElementById("condition").innerText = data.condition;
document.getElementById("desc").innerText = descData[data.name] || "";

// tampilkan deskripsi kalau ada
if (data.desc) {
    document.getElementById("desc").innerText = data.desc;
} else {
    document.getElementById("desc").innerText = "";
}
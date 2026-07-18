const form = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");

let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("medicineName").value;
    const dosage = document.getElementById("dosage").value;
    const time = document.getElementById("medicineTime").value;
    const imageInput = document.getElementById("medicineImage");
const image = imageInput.files.length > 0
    ? URL.createObjectURL(imageInput.files[0])
    : "";

    medicines.push({
        name,
        dosage,
        time,
        image
    });

    displayMedicines();
    localStorage.setItem("medicines", JSON.stringify(medicines));
    form.reset();
});
function displayMedicines(){
    const search = document.getElementById("searchInput").value.toLowerCase();

const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(search)
);
    medicineList.innerHTML = "";

    filteredMedicines.forEach((medicine, index) => {

        medicineList.innerHTML += `
        <div class="medicine-card">
        ${medicine.image ? `<img src="${medicine.image}" width="80" height="80">` : ""}
            <h3>${medicine.name}</h3>
            <p>Dosage: ${medicine.dosage}</p>
            <p>Time: ${medicine.time}</p>

            <button onclick="editMedicine(${index})">Edit</button>
            <button onclick="deleteMedicine(${index})">Delete</button>

        </div>
        `;

    });

}
function deleteMedicine(index){
    medicines.splice(index,1);
    localStorage.setItem("medicines", JSON.stringify(medicines));
    displayMedicines();
}

function editMedicine(index){
    document.getElementById("medicineName").value = medicines[index].name;
    document.getElementById("dosage").value = medicines[index].dosage;
    document.getElementById("medicineTime").value = medicines[index].time;

    medicines.splice(index,1);
    displayMedicines();
}
document.getElementById("searchInput").addEventListener("input", displayMedicines);
displayMedicines();
function speakReminder(medicineName) {
    let message = "Please take your medicine " + medicineName;

    window.speechSynthesis.cancel();

    let speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-IN";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
}
let alarmPlayed = false
setInterval(() => {
    console.log("Checking reminder...");

    let now = new Date();

    let currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    console.log(currentTime);

    medicines.forEach((item) => {

        console.log(item.time);

       if (item.time == currentTime && !alarmPlayed) {

    alarmPlayed = true;

    const alarm = document.getElementById("alarmSound");

    alarm.currentTime = 0;

    alarm.play().then(() => {
        console.log("Alarm playing");
    }).catch(err => {
        console.log("Audio Error:", err);
    });
    console.log("VOICE START", item.name);
    speakReminder(item.name);
}

    });
    if(currentTime !== medicines[0]?.time){
    alarmPlayed = false;
}

}, 1000);

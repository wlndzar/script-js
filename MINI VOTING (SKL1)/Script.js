let hitzedVotes = 0;
let wielinoVotes = 0;
let windahVotes = 0;
let speedVotes = 0;

let totalVotes = 0;


const hitzedbutton = document.querySelector("#hitzedBtn");
const hitzedVoteText = document.querySelector("#hitzedVotes");

hitzedbutton.addEventListener("click", function () {

    hitzedVotes++;
    totalVotes++;

    hitzedVoteText.textContent = hitzedVotes;

    document.querySelector("#totalVotes").textContent = totalVotes;

    document.querySelector("#message").textContent =
        "🎉 Kamu memilih Hitzeed ch!";
});



const wielinoButton = document.querySelector("#wielinoBtn");
const wielinoVoteText = document.querySelector("#wielinoVotes");

wielinoButton.addEventListener("click", function () {

    wielinoVotes++;
    totalVotes++;

    wielinoVoteText.textContent = wielinoVotes;

    document.querySelector("#totalVotes").textContent = totalVotes;

    document.querySelector("#message").textContent =
        "🎉 Kamu memilih Wielino!";
});



const windahButton = document.querySelector("#windahBtn");
const windahVoteText = document.querySelector("#windahVotes");

windahButton.addEventListener("click", function () {

    windahVotes++;
    totalVotes++;

    windahVoteText.textContent = windahVotes;

    document.querySelector("#totalVotes").textContent = totalVotes;

    document.querySelector("#message").textContent =
        "🎉 Kamu memilih Windah Basudara!";
});



const speedButton = document.querySelector("#speedBtn");
const speedVoteText = document.querySelector("#speedVotes");

speedButton.addEventListener("click", function () {

    speedVotes++;
    totalVotes++;

    speedVoteText.textContent = speedVotes;

    document.querySelector("#totalVotes").textContent = totalVotes;

    document.querySelector("#message").textContent =
        "🎉 Kamu memilih Ishowspeed!";
});
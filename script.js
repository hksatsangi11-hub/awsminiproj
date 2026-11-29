let time = 60;
let timer;
let started = false;

let input = document.getElementById("input");
let text = document.getElementById("text").innerText.trim();

function startTest() {

    if (started == true) {
        return;
    }

    started = true;

    input.disabled = false;
    input.focus();

    document.getElementById("startBtn").disabled = true;

    timer = setInterval(function() {

        time--;

        document.getElementById("timer").innerText = time;

        if (time == 0) {

            clearInterval(timer);

            input.disabled = true;
            started = false;

            document.getElementById("result").innerText =
                "Test Completed!";

        }

    }, 1000);

}


function checkTyping() {

    let typed = input.value;

    let correct = 0;
    let mistakes = 0;

    for (let i = 0; i < typed.length; i++) {

        if (typed[i] == text[i]) {
            correct++;
        }
        else {
            mistakes++;
        }

    }

    document.getElementById("mistakes").innerText = mistakes;


    let accuracy = 0;

    if (typed.length > 0) {
        accuracy = (correct / typed.length) * 100;
    }
    else {
        accuracy = 100;
    }

    document.getElementById("accuracy").innerText =
        Math.round(accuracy) + "%";


    let timeUsed = 60 - time;

    if (timeUsed > 0) {

        let wpm = (correct / 5) / (timeUsed / 60);

        document.getElementById("wpm").innerText =
            Math.round(wpm);

    }

}


function restartTest() {

    clearInterval(timer);

    time = 60;
    started = false;

    input.value = "";
    input.disabled = true;

    document.getElementById("timer").innerText = 60;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = "100%";
    document.getElementById("mistakes").innerText = 0;
    document.getElementById("result").innerText = "";

    document.getElementById("startBtn").disabled = false;

}

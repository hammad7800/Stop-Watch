var seconds = 0;
var minutes = 0;
var hours = 0;
var timer = null;

function start() {
    if (timer === null) {
        timer = setInterval(run, 1000);
    }
}
function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    seconds = 0;
    minutes = 0;
    hours = 0;
    document.getElementById('display').innerHTML = "00:00:00";
}
function run() {
    seconds++;
    if (seconds == 60) {
        seconds = 0;
        minutes++;
        if (minutes == 60) {
            minutes = 0;
            hours++;
        }
    }
    var displaySeconds = seconds < 10 ? "0" + seconds : seconds;
    var displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    var displayHours = hours < 10 ? "0" + hours : hours;
    document.getElementById('display').innerHTML = displayHours + ":" + displayMinutes + ":" + displaySeconds;
}
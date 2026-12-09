// Pig Dice Game by Bernie

// Event
document.getElementById("roll1").addEventListener("click", roll1);

let turnPoint = 0;
let totalNum = 0;
document.getElementById("green1").style.backgroundColor = "green";
document.getElementById("green1").style.color = "white";

function roll1() {
  // random number
  let img = document.getElementById("img1");
  let ranNum = Math.floor(Math.random() * 6) + 1;
  if (ranNum == 1) {
    img.src = "img/dice1.png";
    turnPoint = 0;
    // disable the other player's btn
    document.getElementById("roll2").disabled = false;
    document.getElementById("hold2").disabled = false;
    document.getElementById("roll1").disabled = true;
    document.getElementById("hold1").disabled = true;
    document.getElementById("green2").style.backgroundColor = "green";
    document.getElementById("green1").style.backgroundColor = "white";
    document.getElementById("green2").style.color = "white";
    document.getElementById("green1").style.color = "black";
  } else if (ranNum == 2) {
    img.src = "img/dice2.png";
    turnPoint = turnPoint + 2;
  } else if (ranNum == 3) {
    img.src = "img/dice3.png";
    turnPoint = turnPoint + 3;
  } else if (ranNum == 4) {
    img.src = "img/dice4.png";
    turnPoint = turnPoint + 4;
  } else if (ranNum == 5) {
    img.src = "img/dice5.png";
    turnPoint = turnPoint + 5;
  } else if (ranNum == 6) {
    img.src = "img/dice6.png";
    turnPoint = turnPoint + 6;
  }

  document.getElementById("rollCount1").innerHTML = turnPoint;
}

document.getElementById("roll2").addEventListener("click", roll2);

function roll2() {
  let img = document.getElementById("img2");
  let ranNum = Math.floor(Math.random() * 6) + 1;
  if (ranNum == 1) {
    img.src = "img/dice1.png";
    turnPoint = 0;
    // disable the other player's btn
    document.getElementById("roll1").disabled = false;
    document.getElementById("hold1").disabled = false;
    document.getElementById("roll2").disabled = true;
    document.getElementById("hold2").disabled = true;
    document.getElementById("green1").style.backgroundColor = "green";
    document.getElementById("green2").style.backgroundColor = "white";
    document.getElementById("green2").style.color = "black";
    document.getElementById("green1").style.color = "white";
  } else if (ranNum == 2) {
    img.src = "img/dice2.png";
    turnPoint = turnPoint + 2;
  } else if (ranNum == 3) {
    img.src = "img/dice3.png";
    turnPoint = turnPoint + 3;
  } else if (ranNum == 4) {
    img.src = "img/dice4.png";
    turnPoint = turnPoint + 4;
  } else if (ranNum == 5) {
    img.src = "img/dice5.png";
    turnPoint = turnPoint + 5;
  } else if (ranNum == 6) {
    img.src = "img/dice6.png";
    turnPoint = turnPoint + 6;
  }

  document.getElementById("rollCount2").innerHTML = turnPoint;
}

document.getElementById("hold1").addEventListener("click", hold1);

function hold1() {
  document.getElementById("roll2").disabled = false;
  document.getElementById("hold2").disabled = false;
  document.getElementById("roll1").disabled = true;
  document.getElementById("hold1").disabled = true;
  totalPoints("totalPoints1");
  document.getElementById("green2").style.backgroundColor = "green";
  document.getElementById("green1").style.backgroundColor = "white";
  document.getElementById("green2").style.color = "white";
  document.getElementById("green1").style.color = "black";
}

document.getElementById("hold2").addEventListener("click", hold2);

function hold2() {
  document.getElementById("roll1").disabled = false;
  document.getElementById("hold1").disabled = false;
  document.getElementById("roll2").disabled = true;
  document.getElementById("hold2").disabled = true;
  totalPoints("totalPoints2");
  document.getElementById("green1").style.backgroundColor = "green";
  document.getElementById("green2").style.backgroundColor = "white";
  document.getElementById("green2").style.color = "black";
  document.getElementById("green1").style.color = "white";
}

function totalPoints(totalPoints) {
  totalNum = +document.getElementById(totalPoints).innerHTML;
  document.getElementById(totalPoints).innerHTML = totalNum + turnPoint;
  totalNum = +document.getElementById(totalPoints).innerHTML;
  turnPoint = 0;
  if (totalNum >= 100) {
    document.getElementById("roll1").disabled = true;
    document.getElementById("hold1").disabled = true;
    document.getElementById("roll2").disabled = true;
    document.getElementById("hold2").disabled = true;
    console.log(`${totalPoints} wins`);
    if (totalPoints == "totalPoints1") {
      document.getElementById("win").innerHTML = "Player 1 Wins";
    } else if (totalPoints == "totalPoints2") {
      document.getElementById("win").innerHTML = "Player 2 Wins";
    }
  }
}

document.getElementById("reset").addEventListener("click", reset);

function reset() {
  document.getElementById("totalPoints1").innerHTML = "";
  document.getElementById("totalPoints2").innerHTML = "";
  document.getElementById("rollCount1").innerHTML = "";
  document.getElementById("rollCount2").innerHTML = "";
  document.getElementById("img1").src = "img/dice6.png";
  document.getElementById("img2").src = "img/dice6.png";
  document.getElementById("roll1").disabled = false;
  document.getElementById("hold1").disabled = false;
  document.getElementById("roll2").disabled = true;
  document.getElementById("hold2").disabled = true;
  document.getElementById("green1").style.backgroundColor = "green";
  document.getElementById("green2").style.backgroundColor = "white";
  document.getElementById("green2").style.color = "black";
  document.getElementById("green1").style.color = "white";
}

var userinput = document.getElementById("date");
userinput.max = new Date().toISOString().split("T")[0];
var btn = document.querySelector(".btn");
btn.addEventListener("click", calculateAge);

function calculateAge() {
    if (userinput.value === "") {
        alert("Please select your birth date");
        return;
    }

    let birthDate = new Date(userinput.value);
    // console.log(birthDate)
    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();

    let today = new Date();
    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    let d3, m3, y3;

    y3 = y2 - y1;

    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--;
        d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1;
    }

    console.log(y3 + " " + m3 + " " + d3);
    // Display result
    document.getElementById("result").innerHTML =
        `You are <b>${y3}</b> years, <b>${m3}</b> months, and <b>${d3}</b> days old.`;
}

function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}

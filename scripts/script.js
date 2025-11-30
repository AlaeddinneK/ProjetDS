function calculateResult() {
    let totalQuestions = 10;
    let score = 0;

    for (let i = 1; i <= totalQuestions; i++) {

        let radios = document.getElementsByName("q" + i);
        let answered = false;

        for (let r of radios) {
            if (r.checked) {
                answered = true;
                score += parseInt(r.value);
            }
        }

        if (!answered) {
            document.getElementById("result").innerHTML =
                "Please answer all questions before submitting.";
            document.getElementById("result").style.color = "red";
            return;
        }
    }

    document.getElementById("result").innerHTML =
        "Your Score: <strong>" + score + "/10</strong>";
    document.getElementById("result").style.color = "green";
}

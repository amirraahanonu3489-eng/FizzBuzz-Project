const startButton = document.getElementById('startButton');
const output = document.getElementById('output');

startButton.addEventListener('click', () => {
    output.textContent = '';
    for (let i = 1; i <= 100; i++) {
        let text = "";

        if (i % 3 === 0 && i % 5 === 0) {
            text = "FizzBuzz";
        } else if (i % 3 === 0) {
            text = "Fizz";
        } else if (i % 5 === 0) {
            text = "Buzz";
        } else {
            text = i;
        }

        const p = document.createElement('p');
        p.textContent = text;
        output.appendChild(p);
    }
});

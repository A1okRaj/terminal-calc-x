/* Matrix Background */

const canvas =
document.getElementById("matrix");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const letters =
"01";

const fontSize = 16;

const columns =
canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){

    drops[i] = 1;
}

function drawMatrix(){

    ctx.fillStyle =
    "rgba(0,0,0,0.05)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle =
    "#00ff88";

    ctx.font =
    fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text =
        letters[
            Math.floor(
                Math.random() *
                letters.length
            )
        ];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if(
            drops[i] * fontSize >
            canvas.height &&
            Math.random() > 0.975
        ){

            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix,33);

/* Calculator */

const input =
document.getElementById(
    "commandInput"
);

const terminal =
document.getElementById(
    "terminalBody"
);

input.addEventListener(
    "keydown",
    function(e){

    if(e.key === "Enter"){

        const expression =
        input.value;

        if(expression.trim() === ""){
            return;
        }

        /* User Line */

        const userLine =
        document.createElement("div");

        userLine.classList.add("line");

        userLine.innerHTML = `
        <span class="prompt">></span>
        <span>${expression}</span>
        `;

        terminal.appendChild(userLine);

        /* Result */

        let result = "";

        try{

            result =
            eval(expression);

        }catch{

            result =
            "Syntax Error";
        }

        const resultLine =
        document.createElement("div");

        resultLine.classList.add("line");

        resultLine.innerHTML = `
        <span class="prompt">=</span>
        <span>${result}</span>
        `;

        terminal.appendChild(resultLine);

        terminal.scrollTop =
        terminal.scrollHeight;

        input.value = "";
    }
});
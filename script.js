const letters ="10";

function scrambleText(element, speed = 70, lineByLine = false) {
const originalText = element.dataset.value || element.textContent;
element.dataset.value= originalText;

clearInterval(element.scrambleInterval);

const lines = lineByLine ? originalText.split("\n") : [originalText];

let iteration = 0;
const maxlength = Math.max(...lines.map(line=>line.length));

element.scrambleInterval = setInterval(() => {
element.textContent = lines.map(line => {
return line.split("").map((letter,index) => {
if (letter === " "|| letter === "\t") {
return letter;
}

if (index < iteration) {
    return letter;
}

return letters[
Math.floor(Math.random()*letters.length)
];

}).join("");
}).join("\n");

if (iteration >= maxlength) {
clearInterval(element.scrambleInterval);
element.textContent = originalText;
}

iteration += 0.5;
},speed);
}

window.addEventListener("DOMContentLoaded",()=> {
document.querySelectorAll(".ascii").forEach(element=> {
scrambleText(element,70,true);
});
document.querySelectorAll(".scramble").forEach(element=> {
element.addEventListener("mouseenter", () => {
scrambleText(element,70,false);
});
document.querySelectorAll(".scramble").forEach(element=> {
scrambleText(element,70,false);
});
});
document.querySelectorAll(".scramble1").forEach(element=> {
element.addEventListener("mouseenter", () => {
scrambleText(element,20,false);
})
});
document.querySelectorAll(".scramble1").forEach(element=> {
scrambleText(element,20,false);
});
});
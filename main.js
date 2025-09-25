const yesBox = document.querySelector('.yesBox');
const noBox = document.querySelector('.noBox');
const gameContainer = document.querySelector('.game-container');

yesBox.addEventListener('click', () => {
    const popUp = document.getElementById('Pop-up-msg');
    popUp.style.display = "block";
    document.getElementById('body').classList.add('filter');
});

noBox.addEventListener('mouseover', () => {
    let btnSize = 60; // step size
    let maxX = gameContainer.offsetWidth - noBox.offsetWidth;
    let maxY = gameContainer.offsetHeight - noBox.offsetHeight;

    let newPoint = {
        x: Math.floor(Math.random() * (maxX / btnSize)) * btnSize,
        y: Math.floor(Math.random() * (maxY / btnSize)) * btnSize
    };

    noBox.style.left = newPoint.x + "px";
    noBox.style.top = newPoint.y + "px";
});

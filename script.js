function opn() {
    const dropdown = document.querySelector('.dropdown');
    dropdown.classList.toggle("none")
};

function opnn() {
    const dropdown1 = document.querySelector('.dropdown1');
    dropdown1.classList.toggle("none")
};

document.getElementById('search-button').addEventListener('click', function () {
    let searchOverlay = document.getElementById('search-overlay');
    searchOverlay.style.display = 'flex';
    searchOverlay.querySelector('input').focus();
});

document.getElementById('close-btn').addEventListener('click', function () {
    let searchOverlay = document.getElementById('search-overlay');
    searchOverlay.style.display = 'none';
});




document.addEventListener('DOMContentLoaded', function () {
    let links = document.querySelectorAll('.mn3-1 > nav ul li a');
    let imageSections = document.querySelectorAll('.images');

    links.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();

            imageSections.forEach(function (section) {
                section.classList.remove('active');
            });

            let targetId = link.id + '-images';
            document.getElementById(targetId).classList.add('active');
        });
    });
});





const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const circles = [
    { x: 550, y: 230, radius: 80, percentage: 90, color: '#B19777' },
    { x: 820, y: 230, radius: 80, percentage: 75, color: '#B19777' },
    { x: 1090, y: 230, radius: 80, percentage: 88, color: '#B19777' },
    { x: 1360, y: 230, radius: 80, percentage: 83, color: '#B19777' }
];

function drawCircleWithPercentage(circle) {
    const { x, y, radius, percentage, color } = circle;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 5;
    ctx.stroke();

    const endAngle = (percentage / 100) * 2 * Math.PI;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, endAngle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.font = '16px Arial';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(percentage + '%', x, y);
}

circles.forEach(drawCircleWithPercentage);



function toggleMenu() {
    var menu = document.getElementById("menu"); 
    menu.classList.toggle("show-menu"); 
}







// window.onscroll = function () { scrollFunction() };

// function scrollFunction() {
//     if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
//         document.querySelector(".nvb").classList.add("fixed");
//     } else {
//         document.querySelector(".nvb").classList.remove("fixed");
//     }
// }



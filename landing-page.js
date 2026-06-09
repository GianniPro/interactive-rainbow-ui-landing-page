// Grab elements
const selectElement = (selector) => {
    const element = document.querySelector(selector);
    if(element) return element;
    throw new Error(`Something went wrong! Make sure that ${selector} exists/is typed correctly.`);  
};

// Switch theme/add to local storage
const body = document.body;
const themeToggleBtn = selectElement('#theme-toggle-btn');
const currentTheme = localStorage.getItem('currentTheme');

// Check to see if there is a theme preference in local Storage, if so add the ligt theme to the body
if (currentTheme) {
    body.classList.add('dark-theme');
}

themeToggleBtn.addEventListener('click', function () {
    // Add light theme on click
    body.classList.toggle('dark-theme');

    // If the body has the class of light theme then add it to local Storage, if not remove it
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('currentTheme', 'themeActive');
    } else {
        localStorage.removeItem('currentTheme');
    }
});

//Sidenav
function openNav() {
    document.getElementById("mySidenav").style.width = "250px";
    document.getElementById("openbtn").style.visibility = "hidden";
  }
  
  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    document.getElementById("openbtn").style.visibility = "visible";
  }

//   Activate Nav Background Color and Shadow on Scroll

  document.addEventListener('DOMContentLoaded', function() {
    const navigation = document.getElementById('myNavigation');
  
    window.addEventListener('scroll', function() {
    if (window.scrollY > 0) {
        navigation.classList.add('nav-box-shadow-and-nav-bg');
    } else {
        navigation.classList.remove('nav-box-shadow-and-nav-bg');
    }
  });
  })


  // Function to generate a random number between min and max
function getRandomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

// Function to create and animate circles
function createCircle() {
    const circle = document.createElement('div');
    circle.classList.add('circle');
    circle.style.backgroundColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
    const size = getRandomNumber(10, 100);
    const position = getRandomNumber(0, window.innerWidth);
    const duration = getRandomNumber(5, 20);
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.left = `${position}px`;
    document.getElementById('circles-container').appendChild(circle);

    // Add animation duration based on circle's size
    circle.style.animationDuration = `${duration}s`;

    // Remove circle from DOM after animation ends
    circle.addEventListener('animationend', () => {
        circle.remove();
    });
}

// Create circles at intervals
setInterval(createCircle, 1000); // Adjust interval to control the frequency of circles


//Sidenav
function closeCookieBanner() {
    document.getElementById("cookie-banner-js").style.height = "0vh";
    document.getElementById("second-cookie-banner").style.height = "0vh";
    document.getElementById("second-cookie-banner").style.visibility = "hidden";
}


document.querySelectorAll(".form__input").forEach(inputElement => {
    inputElement.addEventListener("blur", e => {
        if (inputElement.placeholder === "Username or email" && inputElement.value.trim().length < 10) {
            setInputError(inputElement, "Your Username must be at least 10 letters");
        }
    });
    
    inputElement.addEventListener("input", e => {
        clearInputError(inputElement);
        });
    });
    
    function setInputError(inputElement, message) {
        inputElement.classList.add("form__input--error");
        inputElement.parentElement.querySelector(".form__input-error-message").textContent = message;
    }

// login-modal openSignInModal() closeSignInModal

function openSignInModal() {
    // document.getElementById("login-modal").style.visibility = "visible";
    document.getElementById("login-modal").style.display = "flex";
}

function closeSignInModal() {
    // document.getElementById("login-modal").style.visibility = "visible";
    document.getElementById("login-modal").style.display = "none";
}


document.addEventListener('DOMContentLoaded', function() {
    // Function to check if an element is in the viewport
    function isInViewport(element) {
        var rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Function to handle scroll event
    function scrollHandler() {
        var box = document.querySelector('.box');
        if (isInViewport(box)) {
            box.style.opacity = 1;
            box.style.transform = 'translateY(0)';
            box.style.animation = 'reveal 1s forwards'; // Trigger reveal animation
        } else {
            box.style.animation = 'exit 1s forwards'; // Trigger exit animation when out of view
        }
    }

    // Function to handle scroll event
    function scrollHandle() {
        var boxa = document.querySelector('.box-1');
        if (isInViewport(boxa)) {
            boxa.style.opacity = 1;
            boxa.style.transform = 'translateY(0)';
            boxa.style.animation = 'reveala 1s forwards'; // Trigger reveal animation
        } else {
            boxa.style.animation = 'exita 1s forwards'; // Trigger exit animation when out of view
        }
    }

    window.addEventListener('scroll', scrollHandle);
    window.addEventListener('scroll', scrollHandler);
});


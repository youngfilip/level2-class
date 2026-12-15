let navlinks = document.getElementById('navlinks')
let closeIcon = document.getElementById('closeIcon')
let openIcon = document.getElementById('openIcon')

let isclose = false;

function menuToggle() {
    if (isclose) {
        openIcon.style.display = 'block';
        closeIcon.style.display = 'none';
        navlinks.style.display = 'none';
    } else {

        openIcon.style.display = 'none';
        closeIcon.style.display = 'block';
        navlinks.style.display = 'block';
        
    }
    isclose = !isclose;
}
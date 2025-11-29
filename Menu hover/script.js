const navigation = document.querySelector('.navigation');
const toggle = document.querySelector('.menuToggle');

toggle.onclick = () => {
    navigation.classList.toggle('open');
}

const list = document.querySelectorAll('.navigation li');

function activeLink(){
    list.forEach(item => item.classList.remove('active'));
    this.classList.add('active');
}

list.forEach(item => item.addEventListener('click', activeLink));

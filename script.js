const toggle = document.getElementById('toggle');
const dropdown = document.getElementById('dropdown');

toggle.onclick = () => {
    dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
};
/*document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");

    if
    (document.body.classList.contains("dark-mode"))
 {
    themeButton.textContent = "Switch To light Mode "
 } else {
    themeButton.textContent = "Switch to Dark Mode";
 }
});*/
const themeButton =
document.querySelector ("#theme-toggle");
//Load the saved theme when the page opens 
const savedTheme =
localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "switch to Light Mode";
} else {
    document.body.classList.remove("dark-mode");
    themeButton.textContent = "Switch To Dark Mode";
}
//Switch themes when the botton is clicked 
themeButton.addEventListener("click", function (){
    document.body.classList.toggle("dark-mode");
    const isDarkMode = 
    document.body.classList.contains ("dark-mode");

    if (isDarkMode) {
        themeButton.textContent = "switch To Light mode"
        localStorage.setItem("theme","dark");
    } else {
        themeButton.textContent = "Switch To Dark Mode";
        localStorage.setItem("theme","light");
    }
});



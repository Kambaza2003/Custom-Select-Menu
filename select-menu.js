let selectField = document.querySelector(".selectField");
let selectText = document.getElementById("selectText");
let lists = document.getElementById("lists");
let options = document.getElementsByClassName("options");
let arrowIcon = document.getElementById("arrowIcon");

selectField.addEventListener("click", function() {
    lists.classList.toggle("hide");
    arrowIcon.classList.toggle("rotate");
});

for (const option of options) {
    option.addEventListener("click", function() {
        selectText.textContent = this.textContent;
        lists.classList.toggle("hide");
        arrowIcon.classList.toggle("rotate");
    });
}
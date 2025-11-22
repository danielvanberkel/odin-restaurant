export const menu = function() {
    
    const div = document.createElement("div");
    const text = document.createElement("p");
    text.textContent = "Menu content here";
    div.appendChild(text);

    return div
}
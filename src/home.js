export const home = function() {
    
    const div = document.createElement("div");
    const text = document.createElement("p");
    text.textContent = "Home content here";
    div.appendChild(text);

    return div
}
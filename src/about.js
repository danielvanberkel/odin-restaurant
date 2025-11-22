export const about = function() {
    
    const div = document.createElement("div");
    const text = document.createElement("p");
    text.textContent = "About content here";
    div.appendChild(text);

    return div
}
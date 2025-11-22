// @ts-check
import { home } from './home.js'
import { menu } from './menu.js'
import { about } from './about.js'

export default (function PageLoader() {
    const tabs = document.querySelectorAll(".tab");
    const tabIds = {
        HOME: "home",
        MENU: "menu",
        ABOUT: "about",
    }

    const contentModules = {
        HOME: home(),
        MENU: menu(),
        ABOUT: about(),
    }

    const load = function(content) {
        const contentContainer = document.querySelector("#content");
        contentContainer.textContent = "";
        contentContainer.appendChild(content);
    }

    function listenToTabClick() {
        tabs.forEach(tab => {
            tab.addEventListener("click", tabClickHandler)
        });
    }

    function tabClickHandler(event) {
        const clickedTabId  = event.target.id;
        console.log(`${clickedTabId} is clicked`);
        switch (clickedTabId) {
            case tabIds.HOME:
                load(contentModules.HOME);
                break;
            case tabIds.MENU:
                load(contentModules.MENU);
                break;
            case tabIds.ABOUT:
                load(contentModules.ABOUT);
                break;
            default:
                break;
        }
    }

    listenToTabClick();
})();

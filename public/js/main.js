import { $ } from "./framework/dom.js";
import { createSignal, createEffect } from "./framework/reactive.js";
import { defineComponent } from "./framework/component.js";
import { createRouter } from "./framework/router.js";
import "./app/pages/home-page.js";
// test reactive framework
const clicks = createSignal(0);
createEffect(() => {
    $("#test-message").text(`Дарсан тоо: ${clicks()}`);
});
$("#test-button").on("click", () => {
    clicks.update((count) => count + 1);
});
// define components
defineComponent("neq-products-page", (root) => {
    const heading = document.createElement("h1");
    heading.textContent = "Бүтээгдэхүүн";
    root.append(heading);
});
const page = document.querySelector("#page");
if (page) {
    createRouter({
        "/": "neq-home-page",
        "/products": "neq-products-page",
    }).mount(page);
}

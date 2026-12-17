import { $ } from "./framework/dom.js";
import { createSignal, createEffect } from "./framework/reactive.js";
const clicks = createSignal(0);
createEffect(() => {
    $("#test-message").text(`Дарсан тоо: ${clicks()}`);
});
$("#test-button").on("click", () => {
    clicks.update((count) => count + 1);
});

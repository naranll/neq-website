import { defineComponent } from "../../framework/component.js";
import { pageStyles, phone, phoneLink, servicesMarkup } from "../presentation.js";
defineComponent("neq-contact-page", (root) => {
    root.innerHTML = `
    ${pageStyles}
    <section class="section page-intro">
      <p class="breadcrumb"><a href="#/">Нүүр</a> / Холбоо барих</p>
      <h1>Холбоо барих</h1>
      <p>Техникийн үнэ, нийлүүлэлт, сонголт болон зөвлөгөөний талаар бидэнтэй холбогдоорой.</p>
      <div class="contact-grid">
        <article class="contact-card"><h2>Утсаар холбогдох</h2><p class="phone">${phone}</p><a class="button primary" href="${phoneLink}">Утсаар холбогдох →</a></article>
        <article class="contact-card"><h2>Messenger-ээр холбогдох</h2><p>Messenger хаягийг баталгаажуулж байна. Түр хугацаанд утсаар холбогдоорой.</p></article>
      </div>
    </section>
    <section class="section featured"><h2>Үйлчилгээ</h2>${servicesMarkup()}</section>`;
});

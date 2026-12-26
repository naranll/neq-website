import { defineComponent } from "../../framework/component.js";
import {
  pageStyles,
  phone,
  phoneLink,
  servicesMarkup,
} from "../presentation.js";

// Company Facebook page, supplied by the owner.
const facebookUrl = "https://www.facebook.com/people/NEQ/100063502214796/";

// Opens the same place in the Google Maps site/app (fallback if the embedded map is blocked).
const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Gurvan+Gal+Office+Center";

defineComponent("neq-contact-page", (root) => {
  root.innerHTML = `
    ${pageStyles}
    <section class="section page-intro">
      <p class="breadcrumb"><a href="#/">Нүүр</a> / Холбоо барих</p>
      <h1>Холбоо барих</h1>
      <p>Техникийн үнэ, нийлүүлэлт, сонголт болон зөвлөгөөний талаар бидэнтэй холбогдоорой.</p>
      <div class="contact-layout">
        <div class="contact-info">
          <article class="contact-card"><h2>Утсаар холбогдох</h2><p class="phone">${phone}</p><a class="button primary" href="${phoneLink}">Утсаар холбогдох →</a></article>
          <article class="contact-card"><h2>Facebook</h2><p>Манай Facebook хуудсаар зочилж, мессеж илгээнэ үү.</p><a class="button outline" href="${facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook хуудас үзэх →</a></article>
          <article class="contact-card"><h2>Байршил</h2><p>Gurvan Gal Office Center</p><a class="text-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Google Maps дээр нээх →</a></article>
        </div>
        <div class="contact-map">
          <iframe title="Байршил — Google Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10696.635787390558!2d106.89686536788938!3d47.913961888057415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d969248c88b62e9%3A0xba1df42d31efab09!2sGurvan%20Gal%20Office%20Center!5e0!3m2!1sen!2smn!4v1798272973532!5m2!1sen!2smn" width="600" height="450" style="border:0;" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </div>
    </section>
    <section class="section featured"><h2>Үйлчилгээ</h2>${servicesMarkup()}</section>`;
});

/*
 * static-site.js
 * Replaces the WordPress server features of the old kkshatriya.in site with
 * static equivalents so the site can be hosted on GitHub Pages:
 *   - Contact forms (Contact Form 7)  -> open the visitor's email app (mailto:)
 *   - Site search (WordPress ?s=)    -> Google search limited to kkshatriya.in
 *   - Blog comment forms             -> replaced by a "comments are closed" note
 *   - Shop "Add to cart" / cart      -> send the visitor to the Contact page to enquire
 */
(function () {
  var CONTACT_EMAIL = "ranjeet@kkshatriya.in";
  var SITE_DOMAIN = "kkshatriya.in";

  var me = document.currentScript || document.querySelector('script[src*="static-site.js"]');
  var ROOT = new URL("../", me.src).href; // site root, wherever the site is served from
  var CONTACT_PAGE = ROOT + "contact/";

  function val(form, name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? (el.value || "").trim() : "";
  }

  // 1. Contact forms -> mailto
  function handleContact(e, form) {
    e.preventDefault();
    var name = val(form, "your-name"), email = val(form, "your-email");
    var out = form.querySelector(".wpcf7-response-output");
    if (!name || !email || email.indexOf("@") < 1) {
      if (out) { out.textContent = "Please fill in your name and a valid email address."; out.removeAttribute("aria-hidden"); out.style.display = "block"; }
      form.classList.add("invalid");
      return;
    }
    var subject = val(form, "your-subject") || "Enquiry from kkshatriya.in";
    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + val(form, "your-message");
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    if (out) {
      out.textContent = "Your email app should open with this message. If it doesn't, please write to " + CONTACT_EMAIL + ".";
      out.removeAttribute("aria-hidden"); out.style.display = "block";
    }
    form.classList.remove("invalid"); form.classList.add("sent");
  }

  // 2. Search -> Google site search
  function handleSearch(e, form) {
    e.preventDefault();
    var q = val(form, "s");
    window.location.href = "https://www.google.com/search?q=" + encodeURIComponent("site:" + SITE_DOMAIN + " " + q);
  }

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    if (form.classList.contains("wpcf7-form")) { e.stopImmediatePropagation(); return handleContact(e, form); }
    if (form.classList.contains("searchform") || form.querySelector('input[name="s"]')) { e.stopImmediatePropagation(); return handleSearch(e, form); }
    if (form.classList.contains("cart") || form.id === "commentform") { e.preventDefault(); e.stopImmediatePropagation(); window.location.href = CONTACT_PAGE; }
  }, true);

  // 4. Add to cart buttons/links -> Contact page
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="add-to-cart="], a.add_to_cart_button, a.ajax_add_to_cart, button.single_add_to_cart_button');
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.location.href = CONTACT_PAGE;
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    // point add-to-cart links straight at the contact page (works without JS hover too)
    document.querySelectorAll('a[href*="add-to-cart="]').forEach(function (a) {
      a.setAttribute("href", CONTACT_PAGE);
      a.classList.remove("ajax_add_to_cart");
    });
    // 3. Comments are closed on the static site
    document.querySelectorAll("#commentform").forEach(function (f) {
      var p = document.createElement("p");
      p.className = "comments-closed";
      p.textContent = "Comments are closed. To get in touch, please use the Contact page.";
      f.parentNode.replaceChild(p, f);
      var title = document.getElementById("reply-title");
      if (title) title.style.display = "none";
    });
  });
})();

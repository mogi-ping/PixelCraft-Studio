document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
  const menuToggle = document.querySelector(".nav__toggle");
  document.querySelectorAll(".nav__link").forEach((link) => link.addEventListener("click", () => { if (menuToggle) menuToggle.checked = false; }));
  const serviceForm = document.querySelector("#service-form");
  const servicesBody = document.querySelector("#services-body");
  if (serviceForm && servicesBody) {
    serviceForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!serviceForm.reportValidity()) return;
      const name = document.querySelector("#service-name").value.trim();
      const price = Number(document.querySelector("#service-price").value);
      const time = document.querySelector("#service-time").value.trim();
      if (!name || !Number.isFinite(price) || price < 0 || !time) return;
      const row = document.createElement("tr");
      [name, price.toLocaleString("ru-RU") + " ₽", time].forEach((value) => {
        const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell);
      });
      const actionCell = document.createElement("td");
      const removeButton = document.createElement("button");
      removeButton.type = "button"; removeButton.className = "button button--secondary service-table__delete"; removeButton.textContent = "Удалить";
      actionCell.appendChild(removeButton); row.appendChild(actionCell); servicesBody.appendChild(row); serviceForm.reset();
    });
    servicesBody.addEventListener("click", (event) => {
      if (event.target.matches(".service-table__delete")) event.target.closest("tr").remove();
    });
  }
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const storageKey = "pixelcraft-contact-draft";
  const fields = ["contact-name", "contact-email", "contact-subject", "contact-message"];
  try { const draft = JSON.parse(localStorage.getItem(storageKey) || "null"); if (draft) fields.forEach((id) => { const el = document.getElementById(id); if (el && typeof draft[id] === "string") el.value = draft[id]; }); } catch (_) { localStorage.removeItem(storageKey); }
  fields.forEach((id) => document.getElementById(id).addEventListener("input", () => { const draft = {}; fields.forEach((fieldId) => draft[fieldId] = document.getElementById(fieldId).value); try { localStorage.setItem(storageKey, JSON.stringify(draft)); } catch (_) {} }));
  form.addEventListener("submit", (event) => { event.preventDefault(); if (!form.reportValidity()) return; status.textContent = "Спасибо! Форма заполнена корректно. В демонстрационной версии данные не отправляются на сервер."; try { const key = "pixelcraft-contact-submissions"; const submissions = JSON.parse(localStorage.getItem(key) || "[]"); submissions.push(Object.fromEntries(new FormData(form).entries())); localStorage.setItem(key, JSON.stringify(submissions)); localStorage.removeItem(storageKey); } catch (_) {} form.reset(); });
});

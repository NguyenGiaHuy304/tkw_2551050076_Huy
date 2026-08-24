const form = document.getElementById("contactForm");
const fields = [...form.querySelectorAll(".field-input")];

function messageFor(field) {
  const v = field.validity;

  if (v.valueMissing) return "Vui lòng điền mục này.";

  if (v.typeMismatch)
    return "Email chưa đúng dạng. Ví dụ: huy@gmail.com";

  if (v.patternMismatch)
    return "Nhập 10 chữ số và bắt đầu bằng số 0.";

  if (v.tooShort)
    return `Ít nhất ${field.minLength} ký tự.`;

  return "";
}

function showError(field) {
  const box = document.getElementById(field.id + "Error");
  const msg = messageFor(field);

  if (msg) {
    field.setAttribute("aria-invalid", "true");
    box.textContent = msg;
  } else {
    field.removeAttribute("aria-invalid");
    box.textContent = "";
  }

  return !msg;
}

fields.forEach((field) => {
  field.addEventListener("input", () => showError(field));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let firstInvalid = null;

  fields.forEach((field) => {
    const ok = showError(field);
    if (!ok && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  alert("Cảm ơn bạn đã gửi tin nhắn!");
  form.reset();
});
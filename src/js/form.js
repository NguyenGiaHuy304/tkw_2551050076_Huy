export function initForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
  
    function messageFor(field) {
      const v = field.validity;
      if (v.valueMissing) return "Vui lòng nhập thông tin này.";
      if (v.typeMismatch) return "Email chưa đúng định dạng (ví dụ: name@domain.com)";
      if (v.patternMismatch) return "Số điện thoại bao gồm 10 chữ số bắt đầu bằng 0.";
      return field.validationMessage;
    }
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;
  
      Array.from(form.elements).forEach((field) => {
        if (!field.name) return;
        const errorEl = document.getElementById(`${field.id}-error`);
        if (!field.checkValidity()) {
          const msg = messageFor(field);
          field.setAttribute("aria-invalid", "true");
          if (errorEl) errorEl.textContent = msg;
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.removeAttribute("aria-invalid");
          if (errorEl) errorEl.textContent = "";
        }
      });
  
      if (firstInvalid) {
        firstInvalid.focus();
      } else {
        alert("Yêu cầu hỗ trợ của bạn đã được gửi thành công!");
        form.reset();
      }
    });
  }
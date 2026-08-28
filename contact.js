// src/js/contact.js
// Validate inline + submit giả lập cho form Contact (Name, Email, Message).
// Không có backend thật -> "gửi thành công" chỉ là fake submit (setTimeout).

const FORM_ID = 'contactForm';

const validators = {
  name: (value) => {
    if (!value) return 'Vui lòng nhập họ tên';
    if (value.length < 2) return 'Họ tên phải có ít nhất 2 ký tự';
    return '';
  },
  email: (value) => {
    if (!value) return 'Vui lòng nhập email';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Email không hợp lệ';
    return '';
  },
  message: (value) => {
    if (!value) return 'Vui lòng nhập nội dung';
    if (value.length < 10) return 'Nội dung quá ngắn (tối thiểu 10 ký tự)';
    return '';
  },
};

// Field nào đã từng blur ít nhất 1 lần -> bật validate-live khi gõ tiếp
const touchedFields = new Set();

function getFieldWrapper(input) {
  return input.closest('.contact-field');
}

function getErrorEl(input) {
  return document.getElementById(`${input.name}-error`);
}

function showError(input, message) {
  const wrapper = getFieldWrapper(input);
  const errorEl = getErrorEl(input);
  if (wrapper) wrapper.classList.add('has-error');
  if (errorEl) errorEl.textContent = message;
  input.setAttribute('aria-invalid', 'true');
}

function clearError(input) {
  const wrapper = getFieldWrapper(input);
  const errorEl = getErrorEl(input);
  if (wrapper) wrapper.classList.remove('has-error');
  if (errorEl) errorEl.textContent = '';
  input.setAttribute('aria-invalid', 'false');
}

function validateField(input) {
  const validator = validators[input.name];
  if (!validator) return true; // field không có rule -> coi như hợp lệ

  const message = validator(input.value.trim());
  if (message) {
    showError(input, message);
    return false;
  }
  clearError(input);
  return true;
}

function bindFieldEvents(form) {
  Object.keys(validators).forEach((fieldName) => {
    const input = form.elements.namedItem(fieldName);
    if (!input) return;

    // Lần đầu rời khỏi field -> validate + đánh dấu "đã chạm"
    input.addEventListener('blur', () => {
      touchedFields.add(fieldName);
      validateField(input);
    });

    // Field đã từng lỗi (touched) -> validate lại theo từng ký tự gõ,
    // để thông báo lỗi biến mất ngay khi người dùng sửa đúng
    input.addEventListener('input', () => {
      if (touchedFields.has(fieldName)) {
        validateField(input);
      }
    });
  });
}

function validateAll(form) {
  let isValid = true;
  let firstInvalidInput = null;

  Object.keys(validators).forEach((fieldName) => {
    const input = form.elements.namedItem(fieldName);
    if (!input) return;

    touchedFields.add(fieldName); // submit -> coi mọi field như đã "chạm"
    const fieldValid = validateField(input);
    if (!fieldValid) {
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = input;
    }
  });

  if (firstInvalidInput) firstInvalidInput.focus();
  return isValid;
}

function setSubmitting(button, isSubmitting) {
  const label = button.querySelector('span');
  if (!label) return;

  if (isSubmitting) {
    button.dataset.originalLabel = label.textContent;
    label.textContent = 'Đang gửi...';
    button.disabled = true;
  } else {
    label.textContent = button.dataset.originalLabel || 'Send Message';
    button.disabled = false;
  }
}

function showSuccess(form) {
  let successEl = form.querySelector('.contact-form__success');
  if (!successEl) {
    successEl = document.createElement('p');
    successEl.className = 'contact-form__success';
    successEl.setAttribute('role', 'status');
    form.prepend(successEl);
  }
  successEl.textContent = 'Cảm ơn bạn! Tin nhắn đã được ghi nhận (bản demo, chưa kết nối gửi email thật).';
  successEl.hidden = false;

  clearTimeout(showSuccess._timer);
  showSuccess._timer = setTimeout(() => {
    successEl.hidden = true;
  }, 5000);
}

function resetFormState(form) {
  form.reset();
  touchedFields.clear();
  Object.keys(validators).forEach((fieldName) => {
    const input = form.elements.namedItem(fieldName);
    if (input) clearError(input);
  });
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;

  if (!validateAll(form)) return;

  const submitButton = form.querySelector('.contact-submit');
  setSubmitting(submitButton, true);

  // Không có backend thật -> giả lập độ trễ gửi bằng setTimeout
  setTimeout(() => {
    setSubmitting(submitButton, false);
    showSuccess(form);
    resetFormState(form);
  }, 800);
}

function initContactForm() {
  const form = document.getElementById(FORM_ID);
  if (!form) return; // trang hiện tại không có form Contact -> bỏ qua

  bindFieldEvents(form);
  form.addEventListener('submit', handleSubmit);
}

document.addEventListener('DOMContentLoaded', initContactForm);
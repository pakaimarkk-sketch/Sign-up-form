function getNameInputErrors(input) {
  const value = input.value.trim();

  return {
    valueMissing: value === "",
    tooShort: value.length > 0 && value.length < 3,
    tooLong: value.length > 20,
  };
}

function getEmailInputErrors(input) {
  const value = input.value.trim();
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return {
    valueMissing: value === "",
    valueInvalid: value !== "" && !EMAIL_REGEX.test(value),
  };
}

function getPhoneNumberInputErrors(input) {
  const value = input.value.trim();
  const PHONE_REGEX = /^[+]?[0-9\s\-()]{7,20}$/;

  return {
    valueMissing: value === "",
    valueInvalid: value !== "" && !PHONE_REGEX.test(value),
  };
}

function getPasswordInputErrors(input) {
  const value = input.value;

  return {
    valueMissing: value === "",
    tooShort: value.length > 0 && value.length < 8,
    valueNoUppercase: value !== "" && !/[A-Z]/.test(value),
    valueNoLowercase: value !== "" && !/[a-z]/.test(value),
    valueNoNumber: value !== "" && !/[0-9]/.test(value),
  };
}

function getConfirmPasswordInputErrors(input) {
  const value = input.value.trim();

  return {
    valueMissing: value === "",
  };
}

function getPasswordMatchErrors(password, confirmPassword) {
  return {
    passwordMismatch: confirmPassword !== "" && password !== confirmPassword,
  };
}

function createRequiredMessage(label) {
  return `${label} is required.`;
}

function createMinLengthMessage(label, min) {
  return `${label} is too short. Must be at least ${min} characters.`;
}

function createMaxLengthMessage(label, max) {
  return `${label} is too long. Must be ${max} characters or less.`;
}

function getNameInputMessages(label) {
  return {
    valueMissing: createRequiredMessage(label),
    tooShort: createMinLengthMessage(label, 3),
    tooLong: createMaxLengthMessage(label, 20),
  };
}

function getEmailInputMessages() {
  return {
    valueMissing: createRequiredMessage("Email address"),
    valueInvalid: "Please enter a valid email address.",
  };
}

function getPhoneNumberInputMessages() {
  return {
    valueMissing: createRequiredMessage("Phone number"),
    valueInvalid: "Please enter a valid phone number.",
  };
}

function getPasswordInputMessages() {
  return {
    valueMissing: createRequiredMessage("Password"),
    tooShort: "Password must be 8 characters or more.",
    valueNoUppercase: "Password must include an uppercase letter.",
    valueNoLowercase: "Password must include a lowercase letter.",
    valueNoNumber: "Password must include a number.",
  };
}

function getConfirmPasswordInputMessages() {
  return {
    valueMissing: "Please confirm your password.",
  };
}

function getPasswordMatchMessages() {
  return {
    passwordMismatch: "Passwords do not match.",
  };
}

function getValidationMessage(errors, messages) {
  for (const error in errors) {
    if (errors[error]) {
      return messages[error];
    }
  }

  return "";
}

function applyValidation(input, errorEl, getErrors, getMessages, label = "") {
  const errors = getErrors(input);
  const messages = getMessages(label);
  const message = getValidationMessage(errors, messages);

  errorEl.textContent = message;
  return message;
}

function bindValidation(input, errorEl, getErrors, getMessages, label = "") {
  if (!input || !errorEl) return;

  function runValidation() {
    applyValidation(input, errorEl, getErrors, getMessages, label);
  }

  input.addEventListener("input", runValidation);
  input.addEventListener("blur", runValidation);
}

const fieldConfigs = [
  {
    inputId: "firstName",
    errorId: "firstNameError",
    getErrors: getNameInputErrors,
    getMessages: getNameInputMessages,
    label: "First Name",
  },
  {
    inputId: "lastName",
    errorId: "lastNameError",
    getErrors: getNameInputErrors,
    getMessages: getNameInputMessages,
    label: "Last Name",
  },
  {
    inputId: "e-mail",
    errorId: "e-mailError",
    getErrors: getEmailInputErrors,
    getMessages: getEmailInputMessages,
  },
  {
    inputId: "phone",
    errorId: "phoneError",
    getErrors: getPhoneNumberInputErrors,
    getMessages: getPhoneNumberInputMessages,
  },
  {
    inputId: "password",
    errorId: "passwordError",
    getErrors: getPasswordInputErrors,
    getMessages: getPasswordInputMessages,
  },
  {
    inputId: "confirmPassword",
    errorId: "confirmPasswordError",
    getErrors: getConfirmPasswordInputErrors,
    getMessages: getConfirmPasswordInputMessages,
  },
];

function validateAllFields() {
  let isFormValid = true;

  fieldConfigs.forEach((field) => {
    const input = document.getElementById(field.inputId);
    const errorEl = document.getElementById(field.errorId);

    const message = applyValidation(
      input,
      errorEl,
      field.getErrors,
      field.getMessages,
      field.label,
    );

    if (message) {
      isFormValid = false;
    }
  });

  return isFormValid;
}

function applyPasswordMatchValidation(
  passwordInput,
  confirmPasswordInput,
  errorEl,
) {
  if (!passwordInput || !confirmPasswordInput || !errorEl) return "";

  if (errorEl.textContent) return errorEl.textContent;

  const errors = getPasswordMatchErrors(
    passwordInput.value,
    confirmPasswordInput.value,
  );

  const messages = getPasswordMatchMessages();
  const message = getValidationMessage(errors, messages);

  errorEl.textContent = message;
  return message;
}

function bindFormSubmitValidation(form) {
  if (!form) return;

  form.addEventListener("submit", (event) => {
    const isFieldValid = validateAllFields();

    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const confirmPasswordError = document.getElementById(
      "confirmPasswordError",
    );

    const passwordMatchMessage = applyPasswordMatchValidation(
      passwordInput,
      confirmPasswordInput,
      confirmPasswordError,
    );

    if (!isFieldValid || passwordMatchMessage) {
      event.preventDefault();
    }
  });
}

function initValidation() {
  const form = document.getElementById("formID");

  fieldConfigs.forEach((field) => {
    const input = document.getElementById(field.inputId);
    const errorEl = document.getElementById(field.errorId);

    bindValidation(
      input,
      errorEl,
      field.getErrors,
      field.getMessages,
      field.label,
    );
  });

  bindFormSubmitValidation(form);
}

initValidation();

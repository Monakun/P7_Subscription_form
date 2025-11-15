// Патерн для перевірки email (з умови)
const emailPattern = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("subscribeForm");
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const successDialog = document.getElementById("successDialog");
  const subscribedEmail = document.getElementById("subscribedEmail");
  const dismissButton = document.getElementById("dismissButton");
  const signupCard = document.querySelector(".signup-card");

  function showError(message) {
    emailError.textContent = message;
    emailInput.classList.add("field__input--error");
  }

  function clearError() {
    emailError.textContent = "";
    emailInput.classList.remove("field__input--error");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = emailInput.value.trim();

    // Валідація по регулярному виразу
    if (!emailPattern.test(value)) {
      showError("Valid email required");
      return;
    }

    // Якщо все ок — забираємо форму і показуємо діалог
    clearError();
    subscribedEmail.textContent = value;
    signupCard.classList.add("hidden");

    if (typeof successDialog.showModal === "function") {
      successDialog.showModal();
    } else {
      // fallback, якщо браузер не підтримує <dialog>
      successDialog.classList.add("open");
    }
  });

  emailInput.addEventListener("input", () => {
    if (emailError.textContent) {
      clearError();
    }
  });

  dismissButton.addEventListener("click", () => {
    // Закриваємо діалог і повертаємо форму, щоб можна було ще раз підписатися
    if (typeof successDialog.close === "function") {
      successDialog.close();
    } else {
      successDialog.classList.remove("open");
    }
    signupCard.classList.remove("hidden");
    form.reset();
  });
});

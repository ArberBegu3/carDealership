document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const paymentModal = document.getElementById("paymentModal");
  const closePaymentModal = document.getElementById("closePaymentModal");
  const appointmentTime = document.getElementById("appointmentTime");
  const paymentForm = document.getElementById("paymentForm");
  const bookAppointmentBtn = document.getElementById("bookAppointmentBtn");
  const appointmentDate = document.getElementById("appointmentDate");

  const cardInput = document.getElementById("card-number");

  const expiryInput = paymentForm.querySelector('[placeholder="MM/YY"]');
  const cvvInput = paymentForm.querySelector('[placeholder="123"]');

  const successModal = document.getElementById("successModal");
  const closeSuccessModal = document.getElementById("closeSuccessModal");
  const successForm = document.getElementById("successForm");

  // Set min date to today to prevent past dates
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  appointmentDate.min = `${yyyy}-${mm}-${dd}`;

  // Populate times 08:00 to 18:00
  function populateTimes(minHour = 8) {
    appointmentTime.innerHTML = "";
    for (let hour = minHour; hour <= 18; hour++) {
      const timeStr = (hour < 10 ? "0" + hour : hour) + ":00";
      const option = document.createElement("option");
      option.value = timeStr;
      option.textContent = timeStr;
      appointmentTime.appendChild(option);
    }
  }

  // Initial population of times
  populateTimes();

  // Update available times based on selected date
  appointmentDate.addEventListener("change", () => {
    const selectedDate = new Date(appointmentDate.value);
    const now = new Date();

    if (
      selectedDate.getFullYear() === now.getFullYear() &&
      selectedDate.getMonth() === now.getMonth() &&
      selectedDate.getDate() === now.getDate()
    ) {
      const nextHour = now.getHours() + 1;
      populateTimes(Math.max(nextHour, 8)); // Ensure min hour is 8
    } else {
      populateTimes();
    }
  });

  // Open payment modal
  document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", () => paymentModal.classList.add("show"));
  });

  // Close payment modal
  closePaymentModal.addEventListener("click", () => paymentModal.classList.remove("show"));
  paymentModal.addEventListener("click", e => {
    if (e.target === paymentModal) paymentModal.classList.remove("show");
  });

  // Auto-format card number with spacing every 4 digits
  cardInput.addEventListener("input", e => {
    let cursorPos = e.target.selectionStart;
    let rawValue = e.target.value.replace(/\D/g, "").substring(0,16);
    let formatted = rawValue.match(/.{1,4}/g)?.join(" ") || "";
    e.target.value = formatted;

    let diff = formatted.length - rawValue.length;
    e.target.selectionStart = e.target.selectionEnd = cursorPos + diff;
  });

  // Auto-format expiry MM/YY
  expiryInput.addEventListener("input", e => {
    let value = e.target.value.replace(/\D/g, "").substring(0,4);
    if (value.length > 2) value = value.substring(0,2) + "/" + value.substring(2,4);
    e.target.value = value;
  });

  // Auto-format CVV max 3 digits
  cvvInput.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "").substring(0,3);
  });

  // Payment form submit
  paymentForm.addEventListener("submit", e => {
    e.preventDefault();

    const cardNum = cardInput.value.replace(/\s/g, "");
    const expiryVal = expiryInput.value;
    const cvvVal = cvvInput.value;

    // Card number validation
    if (!/^\d{16}$/.test(cardNum)) {
      alert("Card number must be 16 digits", "error");
      return;
    }

    // Expiry validation
    const [expMonth, expYear] = expiryVal.split("/").map(Number);
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear() % 100;
    if (!expMonth || !expYear || expMonth < 1 || expMonth > 12 ||
        expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      alert("Expiry date must be valid and in the future", "error");
      return;
    }

    // CVV validation
    if (!/^\d{3}$/.test(cvvVal)) {
      alert("CVV must be 3 digits", "error");
      return;
    }

    paymentForm.reset();
    paymentModal.classList.remove("show");
    showSuccessModal();
  });

  // Book appointment
  bookAppointmentBtn.addEventListener("click", () => {
    const date = appointmentDate.value;
    const time = appointmentTime.value;
    const email = document.getElementById("appointmentEmail").value;

    if (!email) {
      alert("Please enter your email to receive appointment confirmation", "warning");
      return;
    }
    if (!date || !time) {
      alert("Please select date and time", "warning");
      return;
    }

   alert(`Appointment booked for ${date} at ${time}. Confirmation sent to ${email}`, "success");
    appointmentDate.value = "";
    appointmentTime.value = "08:00";
    document.getElementById("appointmentEmail").value = "";
    paymentModal.classList.remove("show");
  });

  // Success modal functions
  function showSuccessModal() {
    successModal.classList.add("show");
  }

  closeSuccessModal.addEventListener("click", () => successModal.classList.remove("show"));
  successModal.addEventListener("click", e => {
    if (e.target === successModal) successModal.classList.remove("show");
  });

  // Success form submission
  successForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const subscribe = document.getElementById("subscribeNewsletter").checked;

    alert(`Thank you! Email: ${email} | Subscribed: ${subscribe ? "Yes" : "No"}`, "success");
    successForm.reset();
    successModal.classList.remove("show");
  });
});

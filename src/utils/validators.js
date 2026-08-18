// Reusable validation helpers for forms across the app.

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPhone = (phone) => /^[0-9+\-\s()]{7,15}$/.test(phone);

export const isNotEmpty = (value) => value !== undefined && value !== null && value.toString().trim() !== "";

export const isFutureOrTodayDate = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  return date >= today;
};

export const isReturnAfterPickup = (pickupDate, returnDate) => {
  if (!pickupDate || !returnDate) return false;
  return new Date(returnDate) > new Date(pickupDate);
};

export const validateBookingForm = (form) => {
  const errors = {};

  if (!isNotEmpty(form.fullName)) errors.fullName = "Full name is required.";
  if (!isNotEmpty(form.email)) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Please enter a valid email address.";

  if (!isNotEmpty(form.phone)) errors.phone = "Phone number is required.";
  else if (!isValidPhone(form.phone)) errors.phone = "Please enter a valid phone number.";

  if (!isNotEmpty(form.address)) errors.address = "Address is required.";
  if (!isNotEmpty(form.carId)) errors.carId = "Please select a car.";

  if (!isNotEmpty(form.pickupDate)) errors.pickupDate = "Pickup date is required.";
  else if (!isFutureOrTodayDate(form.pickupDate)) errors.pickupDate = "Pickup date cannot be in the past.";

  if (!isNotEmpty(form.returnDate)) errors.returnDate = "Return date is required.";
  else if (!isReturnAfterPickup(form.pickupDate, form.returnDate)) {
    errors.returnDate = "Return date must be after the pickup date.";
  }

  if (!isNotEmpty(form.pickupTime)) errors.pickupTime = "Pickup time is required.";
  if (!isNotEmpty(form.dropTime)) errors.dropTime = "Drop time is required.";
  if (!isNotEmpty(form.pickupLocation)) errors.pickupLocation = "Pickup location is required.";
  if (!form.acceptTerms) errors.acceptTerms = "You must accept the terms and conditions.";

  return errors;
};

export const validateSignupForm = (form) => {
  const errors = {};
  if (!isNotEmpty(form.name)) errors.name = "Name is required.";
  if (!isNotEmpty(form.email)) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Please enter a valid email address.";
  if (!isNotEmpty(form.phone)) errors.phone = "Phone number is required.";
  else if (!isValidPhone(form.phone)) errors.phone = "Please enter a valid phone number.";
  if (!isNotEmpty(form.password)) errors.password = "Password is required.";
  else if (form.password.length < 6) errors.password = "Password must be at least 6 characters.";
  if (form.confirmPassword !== form.password) errors.confirmPassword = "Passwords do not match.";
  return errors;
};

export const validateLoginForm = (form) => {
  const errors = {};
  if (!isNotEmpty(form.email)) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Please enter a valid email address.";
  if (!isNotEmpty(form.password)) errors.password = "Password is required.";
  return errors;
};

export const validateContactForm = (form) => {
  const errors = {};
  if (!isNotEmpty(form.name)) errors.name = "Name is required.";
  if (!isNotEmpty(form.email)) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Please enter a valid email address.";
  if (!isNotEmpty(form.message)) errors.message = "Message is required.";
  return errors;
};

"use server";

export interface ContactFormState {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string;
    phone?: string;
    email?: string;
    projectType?: string;
    message?: string;
  };
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const projectType = formData.get("projectType")?.toString();
  const message = formData.get("message")?.toString().trim();

  const errors: ContactFormState["errors"] = {};

  // Simple validation rules
  if (!name || name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  // Indian phone number regex check
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phone || !phoneRegex.test(phone.replace(/\D/g, ""))) {
    errors.phone = "Please enter a valid 10-digit Indian phone number.";
  }

  // If email is provided, validate it
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // Return validation errors if any exist
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors in the form.",
      errors,
    };
  }

  // Log contact form details on server for debugging
  console.log("New Inquiry Received:", { name, phone, email, projectType, message });

  return {
    success: true,
    message: "Thank you for reaching out. Our design consultant will contact you within 24 hours.",
  };
}

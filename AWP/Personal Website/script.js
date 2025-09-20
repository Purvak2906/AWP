function showCategory(id) {
  document.querySelectorAll('.category').forEach(c => c.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

function showContact() {
  const val = document.getElementById("contactSelect").value;
  const box = document.getElementById("contactInfo");
  const contacts = {
    email: "📧 Email: purva@example.com",
    phone: "📱 Phone: +91 98765 43210",
    linkedin: "💼 LinkedIn: linkedin.com/in/purva",
    instagram: "📸 Instagram: @purva_insta"
  };
  box.innerText = contacts[val] || "";
}

let donors = [];
function showDonorForm() {
  document.getElementById('donor-form').style.display = 'block';
  document.getElementById('needer-form').style.display = 'none';
  document.getElementById('donor-dataset').style.display = 'none';
}
function showNeederForm() {
  document.getElementById('needer-form').style.display = 'block';
  document.getElementById('donor-form').style.display = 'none';
  document.getElementById('donor-dataset').style.display = 'none';
}
function submitDonor(event) {
  event.preventDefault();
  const donor = {
    name: document.getElementById('donor-name').value,
    age: document.getElementById('donor-age').value,
    address: document.getElementById('donor-address').value,
    phone: document.getElementById('donor-phone').value,
    blood: document.getElementById('donor-blood').value,
    payment: document.getElementById('donor-payment').value
  };
  donors.push(donor);
  document.getElementById('donor-msg').textContent =
    "Thank you! Your donation application has been submitted. ❤️";
  document.getElementById('donor-form-data').reset();
}
function submitNeeder(event) {
  event.preventDefault();
  const neededBlood = document.getElementById('needer-blood').value;
  const msg = document.getElementById('needer-msg');
  const tbody = document.getElementById('dataset-body');
  tbody.innerHTML = "";
  if (matchFound) {
    msg.textContent = "✅ Matching donor(s) available!";
    msg.style.color = "green";
  } else {
    msg.textContent = "❌ No matching donor found. Showing all donors.";
    msg.style.color = "red";
  }
  document.getElementById('donor-dataset').style.display = 'block';
  document.getElementById('needer-form').style.display = 'none';
  if (donors.length === 0) {
    msg.textContent = "No donors available currently. ❌";
    msg.style.color = "red";
    return;
  }
  let matchFound = false;
  donors.forEach(d => {
    const row = document.createElement("tr");
    if (d.blood === neededBlood) {
      row.innerHTML = `
        <td>⭐ ${d.name}</td>
        <td>${d.age}</td>
        <td>${d.address}</td>
        <td>${d.phone}</td>
        <td>${d.blood}</td>
        <td>${d.payment}</td>
      `;
      row.style.backgroundColor = "#d4edda"; // light green
      matchFound = true;
    } else {
      Sorry here is NO Donor.
       if we have then we will conact you  within 3 hours by your phone number
    }
    tbody.appendChild(row);
  });
}

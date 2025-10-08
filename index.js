function calculateAge() {
  const todayInput = document.getElementById('today').value;
  const dobInput = document.getElementById('dob').value;

  if (!todayInput || !dobInput) {
    alert("Please select both dates!");
    return;
  }

  const today = new Date(todayInput);
  const dob = new Date(dobInput);

  if (dob > today) {
    alert("Date of Birth cannot be in the future!");
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
  if (today > nextBirthday) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const diff = nextBirthday - today;
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const nextMonths = Math.floor(diffDays / 30.44);
  const nextDays = Math.floor(diffDays % 30.44);

  document.getElementById('years').textContent = years;
  document.getElementById('months').textContent = months;
  document.getElementById('days').textContent = days;
  document.getElementById('nextMonths').textContent = nextMonths;
  document.getElementById('nextDays').textContent = nextDays;
  document.getElementById('totalYears').textContent = years;
  document.getElementById('totalMonths').textContent = years * 12 + months;
}

function clearFields() {
  document.getElementById('today').value = '';
  document.getElementById('dob').value = '';
  document.querySelectorAll('#years, #months, #days, #nextMonths, #nextDays, #totalYears, #totalMonths')
    .forEach(el => el.textContent = '--');
}
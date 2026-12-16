window.addEventListener('load', () => {
    const params = (new URL(document.location)).searchParams;
    const nprop = params.get('name');
    if (nprop) {
      document.getElementById('prop').value = nprop;
    }
});

function frmsbm() {
  const nameVal = document.getElementById('nam').value.trim();
  const emailVal = document.getElementById('email').value.trim();
  const numVal = document.getElementById('num').value.trim();
  const propVal = document.getElementById('prop').value.trim();

  if (!nameVal) {
    alert('Please enter your Name');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    alert('Email Address is incorrect');
    return;
  }
  if (!/^[6-9]\d{9}$/.test(numVal)) {
    alert('Mobile Number is incorrect (enter a valid 10-digit number)');
    return;
  }
  if (!propVal) {
    alert('Please enter what you are looking for');
    return;
  }

  document.getElementById('subm').style['display'] = 'block';
  document.getElementById('frm').style['display'] = 'none';
}

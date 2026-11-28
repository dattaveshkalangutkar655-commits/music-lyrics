const checklist = [...document.querySelectorAll('#checklist input[type="checkbox"]')];
const progress = document.getElementById('check-progress');

function updateChecklist() {
  const checked = checklist.filter((item) => item.checked).length;
  progress.textContent = `${checked} of ${checklist.length} checked`;
  checklist.forEach((item) => {
    try { localStorage.setItem(`car-companion-check-${item.dataset.key}`, item.checked ? 'true' : 'false'); }
    catch (_) { /* The checklist still works if browser storage is unavailable. */ }
  });
}

checklist.forEach((item) => {
  try { item.checked = localStorage.getItem(`car-companion-check-${item.dataset.key}`) === 'true'; }
  catch (_) { /* Leave unchecked if browser storage is unavailable. */ }
  item.addEventListener('change', updateChecklist);
});
updateChecklist();

document.getElementById('reset-checklist').addEventListener('click', () => {
  checklist.forEach((item) => { item.checked = false; });
  updateChecklist();
});

const parkingNote = document.getElementById('parking-note');
const parkingStatus = document.getElementById('parking-status');
try {
  parkingNote.value = localStorage.getItem('car-companion-parking-note') || '';
} catch (_) { /* Saving is optional if browser storage is unavailable. */ }

document.getElementById('save-parking').addEventListener('click', () => {
  const note = parkingNote.value.trim();
  try {
    if (!note) {
      parkingStatus.textContent = 'Enter a short note first.';
      return;
    }
    localStorage.setItem('car-companion-parking-note', note);
    parkingStatus.textContent = 'Parking note saved on this device.';
  } catch (_) {
    parkingStatus.textContent = 'Could not save the note in this browser.';
  }
});

document.getElementById('clear-parking').addEventListener('click', () => {
  parkingNote.value = '';
  try { localStorage.removeItem('car-companion-parking-note'); } catch (_) { /* Nothing else to clear. */ }
  parkingStatus.textContent = 'Saved parking note cleared.';
});

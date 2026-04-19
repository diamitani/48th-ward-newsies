// Digital Newsies — 48th Ward Volunteer Dashboard
// Pure JS — no dependencies

// === Navigation ===
function navigate(viewId) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  // Show target
  const target = document.getElementById('view-' + viewId);
  if (target) target.classList.add('active');

  // Update sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.view === viewId);
  });

  // Close mobile menu
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');

  // Scroll to top
  window.scrollTo(0, 0);
}

function toggleMobileMenu() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
}

// === Copy Social Post ===
function copySocial(btn) {
  const card = btn.closest('.social-card');
  const content = card.querySelector('.social-content').textContent.trim();
  navigator.clipboard.writeText(content).then(() => {
    btn.textContent = '✅ Copied!';
    setTimeout(() => { btn.textContent = '📋 Copy'; }, 2000);
    showToast('Copied to clipboard!');
  });
}

// === Activity Logger ===
function logActivity() {
  const type = document.getElementById('activityType').value;
  const qty = document.getElementById('activityQty').value;
  const notes = document.getElementById('activityNotes').value;
  const campaign = document.getElementById('activityCampaign');
  const campaignLabel = campaign.options[campaign.selectedIndex].text;

  const icons = {
    flyer: '🗞️', social: '📱', conversation: '💬', event: '📍', door: '🚪'
  };
  const labels = {
    flyer: 'Distributed', social: 'Shared on social', conversation: 'Conversations', event: 'Attended event', door: 'Door knocks'
  };

  const log = document.getElementById('activityLog');
  const item = document.createElement('div');
  item.className = 'activity-item';
  item.style.animation = 'fadeIn 0.3s ease';
  item.innerHTML = `
    <div class="activity-icon">${icons[type]}</div>
    <div class="activity-detail">
      <strong>${labels[type]} ${qty}x — ${campaignLabel}</strong>
      <span>${notes || 'No location specified'}</span>
    </div>
    <div class="activity-time">Just now</div>
  `;
  log.insertBefore(item, log.firstChild);

  // Reset form
  document.getElementById('activityQty').value = 1;
  document.getElementById('activityNotes').value = '';

  showToast(`Logged: ${labels[type]} ${qty}x`);
}

// === Materials Filter ===
function filterMaterials(type, btn) {
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide cards
  document.querySelectorAll('.material-card').forEach(card => {
    if (type === 'all') {
      card.classList.remove('hidden');
    } else {
      card.classList.toggle('hidden', card.dataset.type !== type);
    }
  });
}

// === Toast Notification ===
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

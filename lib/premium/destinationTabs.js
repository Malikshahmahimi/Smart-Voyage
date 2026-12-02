// Popular Destinations region tabs.

export function initDestinationTabs() {
  // Destination Tabs
  document.querySelectorAll('.p-dest-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.p-dest-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.p-dest-region').forEach(r => r.classList.add('hidden'));
      this.classList.add('active');
      const region = this.dataset.region;
      const target = document.querySelector(`.p-dest-region[data-region="${region}"]`);
      if (target) target.classList.remove('hidden');
    });
  });
}

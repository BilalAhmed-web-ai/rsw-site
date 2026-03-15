/**
 * RSW UI Components - JavaScript Utilities
 * Pure vanilla JS implementation with no dependencies
 */

// Utility function to merge class names (similar to clsx/tailwind-merge)
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Theme toggle functionality
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Check for saved theme preference or default to light
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Update icon
    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    themeToggle.innerHTML = isDark ? moonIcon : sunIcon;
  });
}

// Accordion controller
function initAccordions() {
  const accordionTriggers = document.querySelectorAll('[data-accordion-trigger]');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-accordion-trigger');
      const content = document.getElementById(targetId);
      if (content) {
        const isOpen = content.getAttribute('data-state') === 'open';
        content.setAttribute('data-state', isOpen ? 'closed' : 'open');
      }
    });
  });
}

// Dialog/Modal controller
function initDialogs() {
  // Open dialog triggers
  const dialogOpenTriggers = document.querySelectorAll('[data-dialog-open]');
  dialogOpenTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const dialogId = trigger.getAttribute('data-dialog-open');
      const dialog = document.getElementById(dialogId);
      if (dialog) {
        dialog.classList.remove('hidden');
        dialog.setAttribute('data-state', 'open');
      }
    });
  });

  // Close dialog triggers
  const dialogCloseTriggers = document.querySelectorAll('[data-dialog-close]');
  dialogCloseTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const dialog = trigger.closest('[role="dialog"]');
      if (dialog) {
        dialog.classList.add('hidden');
        dialog.setAttribute('data-state', 'closed');
      }
    });
  });

  // Close on overlay click
  const dialogs = document.querySelectorAll('[role="dialog"]');
  dialogs.forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.classList.add('hidden');
        dialog.setAttribute('data-state', 'closed');
      }
    });
  });
}

// Dropdown menu controller
function initDropdownMenus() {
  const dropdownTriggers = document.querySelectorAll('[data-dropdown-trigger]');
  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const dropdownId = trigger.getAttribute('data-dropdown-trigger');
      const dropdown = document.getElementById(dropdownId);
      if (dropdown) {
        const isVisible = !dropdown.classList.contains('hidden');
        // Close all other dropdowns
        document.querySelectorAll('[data-dropdown-menu]').forEach(menu => {
          menu.classList.add('hidden');
        });
        dropdown.classList.toggle('hidden', isVisible);
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('[data-dropdown-menu]').forEach(menu => {
      menu.classList.add('hidden');
    });
  });
}

// Tabs controller
function initTabs() {
  const tabTriggers = document.querySelectorAll('[data-tabs-trigger]');
  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const tabsId = trigger.getAttribute('data-tabs-id');
      const value = trigger.getAttribute('data-tabs-trigger');
      
      // Update triggers
      document.querySelectorAll(`[data-tabs-id="${tabsId}"]`).forEach(t => {
        t.setAttribute('data-state', 'inactive');
      });
      trigger.setAttribute('data-state', 'active');
      
      // Update content
      document.querySelectorAll(`[data-tabs-content="${tabsId}"]`).forEach(content => {
        content.classList.add('hidden');
        content.setAttribute('data-state', 'inactive');
      });
      const targetContent = document.querySelector(`[data-tabs-content="${tabsId}"][data-value="${value}"]`);
      if (targetContent) {
        targetContent.classList.remove('hidden');
        targetContent.setAttribute('data-state', 'active');
      }
    });
  });
}

// Toast notification controller
function showToast(message, options = {}) {
  const { title = '', duration = 5000, type = 'default' } = options;
  
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    ${title ? `<div class="toast-title">${title}</div>` : ''}
    <div class="toast-description">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 300ms ease-in-out';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// Progress bar controller
function setProgress(progressId, value) {
  const progress = document.getElementById(progressId);
  if (progress) {
    const indicator = progress.querySelector('.progress-indicator');
    if (indicator) {
      indicator.style.width = `${Math.min(100, Math.max(0, value))}%`;
    }
  }
}

// Switch controller
function initSwitches() {
  const switches = document.querySelectorAll('[role="switch"]');
  switches.forEach(sw => {
    sw.addEventListener('click', () => {
      const currentState = sw.getAttribute('data-state');
      const newState = currentState === 'checked' ? 'unchecked' : 'checked';
      sw.setAttribute('data-state', newState);
      sw.setAttribute('aria-checked', newState === 'checked');
      
      // Update thumb position
      const thumb = sw.querySelector('[data-state]');
      if (thumb) {
        thumb.setAttribute('data-state', newState);
      }
      
      // Trigger change event
      sw.dispatchEvent(new CustomEvent('change', { 
        detail: { checked: newState === 'checked' } 
      }));
    });
  });
}

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initAccordions();
  initDialogs();
  initDropdownMenus();
  initTabs();
  initSwitches();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    cn,
    initThemeToggle,
    initAccordions,
    initDialogs,
    initDropdownMenus,
    initTabs,
    showToast,
    setProgress,
    initSwitches
  };
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './templates/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        /* Surface — neutral backgrounds */
        paper:       'var(--bg)',
        'paper-2':   'var(--bg-2)',
        'paper-3':   'var(--bg-3)',

        /* Ink — text and borders */
        ink:         'var(--ink)',
        'ink-2':     'var(--ink-2)',
        'ink-3':     'var(--ink-3)',
        'ink-4':     'var(--ink-4)',

        /* Primary accent — dojo red */
        primary:     'var(--primary)',
        'primary-deep': 'var(--primary-deep)',
        'primary-soft': 'var(--primary-soft)',

        /* Belt system colors */
        'belt-white':   'var(--belt-white)',
        'belt-yellow':  'var(--belt-yellow)',
        'belt-orange':  'var(--belt-orange)',
        'belt-green':   'var(--belt-green)',
        'belt-blue':    'var(--belt-blue)',
        'belt-purple':  'var(--belt-purple)',
        'belt-brown':   'var(--belt-brown)',
        'belt-red':     'var(--belt-red)',
        'belt-black':   'var(--belt-black)',

        /* Status colors */
        success:     'var(--success)',
        'success-bg': 'var(--success-bg)',
        'success-text': 'var(--success-text)',
        warning:     'var(--warning)',
        'warning-bg': 'var(--warning-bg)',
        'warning-text': 'var(--warning-text)',
        error:       'var(--error)',
        'error-bg':  'var(--error-bg)',
        'error-text': 'var(--error-text)',
      },
      fontFamily: {
        display: 'var(--f-display)',
        sans:    'var(--f-sans)',
        body:    'var(--f-body)',
        mono:    'var(--f-mono)',
      },
      borderRadius: {
        tight: 'var(--r-1)',
        card:  'var(--r-2)',
        pill:  'var(--r-pill)',
      },
      spacing: {
        's-1': 'var(--s-1)',
        's-2': 'var(--s-2)',
        's-3': 'var(--s-3)',
        's-4': 'var(--s-4)',
        's-5': 'var(--s-5)',
        's-6': 'var(--s-6)',
        's-7': 'var(--s-7)',
        's-8': 'var(--s-8)',
        's-9': 'var(--s-9)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
    },
  },
  plugins: [],
};

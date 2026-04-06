/* App specific styles */

/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Animation for sections */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  animation: fadeInUp 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards;
}

/* Line clamp utilities */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Selection color */
::selection {
  background: rgba(82, 183, 136, 0.3);
  color: #d8f3dc;
}

/* Focus styles */
*:focus-visible {
  outline: 2px solid #52b788;
  outline-offset: 2px;
}

/* Image loading placeholder */
img {
  background: linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%);
}

/* Prevent text selection on interactive elements */
button,
a {
  user-select: none;
}

/* Smooth transitions for all interactive elements */
button,
a,
input,
textarea {
  transition: all 0.3s ease;
}

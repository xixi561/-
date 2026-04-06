@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@100;200;300;400;500;600;700&family=Roboto:wght@100;300;400;500;700;900&display=swap');

@layer base {
  :root {
    --background: 150 60% 5%;
    --foreground: 140 30% 95%;
    --card: 150 50% 10%;
    --card-foreground: 140 30% 95%;
    --popover: 150 50% 10%;
    --popover-foreground: 140 30% 95%;
    --primary: 150 40% 30%;
    --primary-foreground: 140 30% 95%;
    --secondary: 150 30% 15%;
    --secondary-foreground: 140 30% 95%;
    --muted: 150 20% 20%;
    --muted-foreground: 140 20% 70%;
    --accent: 140 50% 45%;
    --accent-foreground: 140 30% 95%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 150 20% 20%;
    --input: 150 20% 20%;
    --ring: 140 50% 45%;
    --radius: 0.625rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Roboto', sans-serif;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Roboto Slab', serif;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #081c15;
}

::-webkit-scrollbar-thumb {
  background: #2d6a4f;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #40916c;
}

/* Felt texture background */
.felt-texture {
  background-color: #081c15;
  background-image: 
    radial-gradient(ellipse at 20% 30%, rgba(45, 106, 79, 0.3) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(64, 145, 108, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 50%, rgba(27, 67, 50, 0.4) 0%, transparent 70%);
}

/* Glow effects */
.glow-green {
  box-shadow: 0 0 20px rgba(82, 183, 136, 0.3), 0 0 40px rgba(82, 183, 136, 0.1);
}

.glow-text {
  text-shadow: 0 0 20px rgba(82, 183, 136, 0.5), 0 0 40px rgba(82, 183, 136, 0.3);
}

/* Card hover effect */
.card-hover {
  transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
}

.card-hover:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(82, 183, 136, 0.2);
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #d8f3dc 0%, #52b788 50%, #2d6a4f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glass effect */
.glass {
  background: rgba(27, 67, 50, 0.3);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(82, 183, 136, 0.2);
}

/* Animation classes */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

/* Section padding */
.section-padding {
  @apply px-4 sm:px-6 lg:px-8 xl:px-12;
}

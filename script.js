document.addEventListener('DOMContentLoaded', () => {
  // Generate Background Waveform
  const bgWaveform = document.querySelector('.bg-waveform');
  const numBgBars = 50;
  
  for (let i = 0; i < numBgBars; i++) {
    const bar = document.createElement('div');
    bar.classList.add('bg-bar');
    
    // Randomize height and animation delay/duration for organic feel
    const minHeight = 20;
    const maxHeight = 100;
    const height = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
    bar.style.height = `${height}%`;
    
    const delay = Math.random() * -2; // Negative delay to start immediately at different points
    const duration = 0.8 + Math.random() * 0.8;
    bar.style.animationDelay = `${delay}s`;
    bar.style.animationDuration = `${duration}s`;
    
    bgWaveform.appendChild(bar);
  }

  // Generate Mini Waveform
  const miniWaveform = document.getElementById('mini-waveform');
  const numMiniBars = 40;
  
  for (let i = 0; i < numMiniBars; i++) {
    const bar = document.createElement('div');
    bar.classList.add('mini-bar');
    
    const delay = Math.random() * -1.5;
    const duration = 0.6 + Math.random() * 0.6;
    
    // Shape the waveform (taller in middle, shorter on edges)
    const position = i / numMiniBars;
    const envelope = Math.sin(position * Math.PI); // Half-sine envelope
    
    bar.style.animationDelay = `${delay}s`;
    bar.style.animationDuration = `${duration}s`;
    
    // Base height modifier based on envelope
    bar.style.transform = `scaleY(${0.5 + envelope * 0.5})`;
    
    miniWaveform.appendChild(bar);
  }

  // Play/Pause Interaction
  const playBtn = document.querySelector('.play-pause-btn');
  const pauseIcon = document.querySelector('.pause-icon');
  const bgBars = document.querySelectorAll('.bg-bar');
  const miniBars = document.querySelectorAll('.mini-bar');
  const statusDot = document.querySelector('.status-dot');
  
  let isPlaying = true;

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    
    if (isPlaying) {
      // Set to Pause icon
      pauseIcon.style.opacity = '1';
      // If we wanted to morph to play, we'd adjust CSS, but for now just basic toggle visualization
      
      // Resume animations
      bgBars.forEach(bar => bar.style.animationPlayState = 'running');
      miniBars.forEach(bar => bar.style.animationPlayState = 'running');
      statusDot.style.animationPlayState = 'running';
    } else {
      // Pause animations
      bgBars.forEach(bar => bar.style.animationPlayState = 'paused');
      miniBars.forEach(bar => bar.style.animationPlayState = 'paused');
      statusDot.style.animationPlayState = 'paused';
    }
  });

  // Simulated Transcript Highlight Progression
  // In a real app, this would be driven by audio time updates
  const highlightSpan = document.querySelector('.highlight');
  if (highlightSpan) {
    // Simple pulsing effect on the highlighted word to show it's active
    setInterval(() => {
      if(isPlaying) {
        highlightSpan.style.opacity = highlightSpan.style.opacity === '0.7' ? '1' : '0.7';
      }
    }, 500);
  }
});

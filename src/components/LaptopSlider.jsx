import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import './LaptopSlider.css';

const slideData = [
  { id: 1, title: "Edskora Platform", description: "Next-generation multi-user institutional management system.", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" },
  { id: 2, title: "Osborn Clinic", description: "Cinematic promotional web experience and medical staff recruitment.", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" },
  { id: 3, title: "Before You Buy India", description: "High-engagement product reviews and affiliate marketing hub.", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80" },
  { id: 4, title: "Particle Engine", description: "Advanced interactive background effects and user experiences.", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80" },
  { id: 5, title: "Cinematic Transitions", description: "Glassmorphism layouts with premium, fluid navigation.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" },
  { id: 6, title: "Vertical Video Studio", description: "9:16 aspect ratio content delivery and thumbnail generation.", image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&q=80" }
];

// Generate dark keys matching the silver laptop aesthetic
const renderKeyboard = () => {
  const keys = [];
  for (let i = 0; i < 76; i++) {
    keys.push(<div key={i} className={`laptop-key ${i === 72 ? 'spacebar' : ''}`}></div>);
  }
  return keys;
};

const LaptopSlider = () => {
  const [rotationCount, setRotationCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Auto-sound enabled by default
  const sectionRef = useRef(null);
  const audioRef = useRef(null);

  const totalSlides = slideData.length;
  const currentIndex = rotationCount % totalSlides;
  const activeSlide = slideData[currentIndex];

  // Intersection Observer to detect when the user scrolls to this section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.disconnect(); };
  }, []);

  const playRapidSound = () => {
    if (audioRef.current && !isMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        setIsMuted(true); // Gracefully mute if browser blocks autoplay
      });
    }
  };

  // Timer rotates every 2 seconds if in view and not hovered
  useEffect(() => {
    if (isHovered || !isInView) return;
    const timer = setInterval(() => {
      setRotationCount((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(timer);
  }, [isHovered, isInView]);

  // Trigger sound on rotation tick
  useEffect(() => {
    if (rotationCount > 0 && isInView) {
      playRapidSound();
    }
  }, [rotationCount, isInView]);

  return (
    <div className="cred-carousel-section" ref={sectionRef}>
      
      {/* Rapid cinematic whoosh sound */}
      <audio 
        ref={audioRef} 
        src="https://actions.google.com/sounds/v1/foley/swoosh.ogg" 
        preload="auto" 
      />

      {/* Audio Button Only */}
      <div className="audio-controls">
        <button 
          className={`audio-toggle ${!isMuted ? 'audio-active' : ''}`} 
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          <span>{isMuted ? "Sound: OFF" : "Sound: ON"}</span>
        </button>
      </div>

      <div className="carousel-layout-wrapper">
        
        {/* 3D Scene Staging */}
        <div 
          className="carousel-scene"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className="carousel-spinner" 
            style={{ transform: `translateZ(-450px) rotateY(${rotationCount * -60}deg)` }}
          >
            {slideData.map((slide, index) => {
              const angle = index * 60;
              const isActive = index === currentIndex;

              return (
                <div 
                  key={slide.id} 
                  className={`carousel-item ${isActive ? 'item-active' : 'item-inactive'}`}
                  style={{ transform: `rotateY(${angle}deg) translateZ(450px)` }}
                >
                  
                  {/* True 3D Open Laptop Model (Silver & Black) */}
                  <div className="macbook-3d-rig">
                    
                    {/* 1. Lid (Screen with thick black bezel) */}
                    <div className="macbook-lid">
                      {/* Dimming overlay prevents 3D flattening bug */}
                      <div className="dim-overlay"></div>
                      <div className="macbook-screen">
                        <img src={slide.image} alt={slide.title} />
                        <div className="screen-glare"></div>
                      </div>
                    </div>

                    {/* 2. Base (Metallic Silver Keyboard) */}
                    <div className="macbook-base">
                      <div className="dim-overlay"></div>
                      <div className="macbook-keyboard-well">
                        {renderKeyboard()}
                      </div>
                      <div className="macbook-trackpad"></div>
                      <div className="macbook-base-lip"></div>
                    </div>
                    
                    {/* Shadow on the floor */}
                    <div className="desk-shadow"></div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Text flows naturally below the laptops, closing the gap */}
        <div className="carousel-text-overlay">
          <div key={rotationCount} className="text-animate-wrapper">
            <h3 className="gradient-text">{activeSlide.title}</h3>
            <p>{activeSlide.description}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LaptopSlider;
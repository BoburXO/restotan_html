/* Language Switcher Styles */
.language-switcher {
  position: relative;
  margin-right: 15px;
  z-index: 1001;
}

.language-dropdown {
  position: relative;
}

.language-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, var(--primary-color), #a50000);
  border: none;
  color: white;
  padding: 10px 16px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 14px;
  box-shadow: 0 4px 15px rgba(139, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.language-btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.language-btn:hover::before {
  left: 100%;
}

.language-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(139, 0, 0, 0.3);
  background: linear-gradient(135deg, #a50000, var(--primary-color));
}

.language-btn i:first-child {
  font-size: 16px;
  animation: rotate 2s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.language-btn:hover i:first-child {
  animation-play-state: paused;
}

.current-lang {
  font-weight: 700;
  letter-spacing: 0.5px;
}

.language-btn i:last-child {
  font-size: 12px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.language-dropdown.show .language-btn i:last-child {
  transform: rotate(180deg);
}

.language-options {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  background: white;
  border: none;
  border-radius: 15px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  min-width: 180px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-20px) scale(0.95);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1002;
  overflow: hidden;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.language-options::before {
  content: "";
  position: absolute;
  top: -8px;
  right: 20px;
  width: 16px;
  height: 16px;
  background: white;
  transform: rotate(45deg);
  border-left: 1px solid rgba(255, 255, 255, 0.2);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.language-options.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0) scale(1);
}

.language-option {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 15px 20px;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
  position: relative;
  overflow: hidden;
}

.language-option::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(139, 0, 0, 0.1), transparent);
  transition: left 0.5s;
}

.language-option:hover::before {
  left: 100%;
}

.language-option:hover {
  background: linear-gradient(135deg, rgba(139, 0, 0, 0.05), rgba(212, 175, 55, 0.05));
  color: var(--primary-color);
  transform: translateX(5px);
}

.language-option.active {
  background: linear-gradient(135deg, var(--primary-color), #a50000);
  color: white;
  font-weight: 600;
}

.language-option.active::before {
  display: none;
}

.language-option .flag {
  font-size: 18px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  transition: transform 0.3s ease;
}

.language-option:hover .flag {
  transform: scale(1.2);
}

.language-option.active .flag {
  transform: scale(1.1);
}

/* Mobile responsive */
@media (max-width: 768px) {
  .language-switcher {
    margin-right: 10px;
  }

  .language-btn {
    padding: 8px 12px;
    font-size: 12px;
  }

  .language-options {
    right: -10px;
    min-width: 160px;
  }

  .language-option {
    padding: 12px 16px;
    font-size: 13px;
  }
}

@media (max-width: 576px) {
  .language-btn .current-lang {
    display: none;
  }

  .language-btn {
    padding: 8px 10px;
    min-width: 44px;
    justify-content: center;
  }

  .language-options {
    right: -20px;
  }
}

/* Animation for language change */
.language-change-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.language-change-animation.show {
  opacity: 1;
  visibility: visible;
}

.language-change-content {
  text-align: center;
  color: white;
}

.language-change-content i {
  font-size: 48px;
  margin-bottom: 20px;
  animation: pulse 1s ease-in-out infinite;
}

.language-change-content h3 {
  font-size: 24px;
  margin-bottom: 10px;
}

.language-change-content p {
  font-size: 16px;
  opacity: 0.9;
}

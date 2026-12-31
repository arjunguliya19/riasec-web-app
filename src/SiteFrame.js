import React, { useState } from 'react';
import logo from './assets/logo-mark.png';

// Change this to https://www.cybersharp.in once the new website is live on that address
export const site = 'https://cybersharp-website.pages.dev';

const nav = [['/schools/', 'For schools'], ['/enterprises/', 'For enterprises'], ['/programs/', 'Programs'], ['/delivery/', 'Delivery'], ['/about/', 'About'], ['/media/', 'Media']];

const columns = [
  ['Programs', [
    ['/programs/cyber-security-education/', 'Cyber Security Education'],
    ['/programs/generative-ai/', 'Generative AI and AI Applications'],
    ['/programs/quantum-essentials/', 'Quantum Essentials'],
    ['/programs/employee-cyber-awareness/', 'Cyber Security Awareness for Employees'],
    ['/delivery/', 'Program delivery'],
  ]],
  ['For schools', [
    ['/schools/', 'Programs for students'],
    ['/schools/#cyber-clubs', 'Cyber Clubs for Schools'],
    ['/schools/#summits', 'Quantech summits and awards'],
  ]],
  ['Cybersharp', [
    ['/about/', 'About us'],
    ['/about/#experts', 'Our experts'],
    ['/about/#testimonials', 'Testimonials'],
    ['/about/#csr', 'Social responsibility'],
    ['/enterprises/', 'For enterprises'],
    ['/media/', 'Media coverage'],
  ]],
];

const Logo = () => (
  <a className="logo" href={`${site}/`} aria-label="Cybersharp home">
    <img src={logo} alt="" width="40" height="50" /><span><b>Cyber</b>sharp</span>
  </a>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <Logo />
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : undefined}>
        {nav.map(([path, label]) => <a key={path} href={site + path}>{label}</a>)}
        <a className="btn" href={`${site}/contact/`}>Book a free session</a>
      </nav>
    </header>
  );
};

export const Footer = () => (
  <footer className="navy">
    <div className="grid">
      <div className="brand">
        <Logo />
        <p>Practical training in cyber safety, AI applications and quantum essentials for schools, colleges and enterprises.</p>
        <a href={`${site}/media/`}>As seen on TV9, ABP News and CNN News18</a>
      </div>
      {columns.map(([name, links]) => (
        <nav key={name} aria-label={name}>
          <h2>{name}</h2>
          <ul>{links.map(([path, label]) => <li key={path}><a href={site + path}>{label}</a></li>)}</ul>
        </nav>
      ))}
    </div>
    <address>
      <a href="mailto:vg@cybersharp.in">vg@cybersharp.in</a>
      <a href="tel:+918800266624">+91 88002 66624</a>
      <a href="https://www.google.com/maps/search/?api=1&query=A-17%2C%201st%20Floor%2C%20Sector%2065%2C%20Noida%2C%20Uttar%20Pradesh%20201301%2C%20India">A-17, 1st Floor, Sector 65, Noida, Uttar Pradesh 201301, India</a>
    </address>
    <div className="legal">
      <span>© {new Date().getFullYear()} Cybersharp Technology LLP</span>
      <a href={`${site}/privacy/`}>Privacy Policy</a>
      <a href={`${site}/terms/`}>Terms of Service</a>
    </div>
  </footer>
);

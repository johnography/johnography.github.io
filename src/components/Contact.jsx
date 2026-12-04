import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import './Contact.css';

// Address is assembled on click so it never sits in the page as plain text.
const EMAIL_PARTS = ['johnography', 'outlook.com'];
const LINKEDIN_URL = 'https://www.linkedin.com/in/johnography/';
const GITHUB_URL = 'https://github.com/johnography';

function sendEmail() {
  window.location.href = `mailto:${EMAIL_PARTS.join('@')}`;
}

export default function Contact() {
  return (
    <>
      <h3>Contact</h3>
      <div className="container smaller neushadow contact">
        <p className="contact__intro">Want to talk shop or work together? Reach out.</p>
        <ul className="contact__list">
          <li>
            <button type="button" className="contact__link contact__link--email" onClick={sendEmail}>
              <FontAwesomeIcon icon={faEnvelope} fixedWidth />
              <span>Email me</span>
            </button>
          </li>
          <li>
            <a className="contact__link contact__link--linkedin" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedin} fixedWidth />
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a className="contact__link contact__link--github" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGithub} fixedWidth />
              <span>GitHub</span>
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}

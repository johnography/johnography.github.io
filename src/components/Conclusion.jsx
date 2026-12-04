import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

const REPO_URL = 'https://github.com/johnography/johnography.github.io';

export default function Conclusion() {
  return (
    <>
      <h2>Conclusion</h2>
      <div className="container neushadow">
        <p>
          Thanks for stopping by. If something here caught your eye, whether it was the fortune machine, the
          constellation, or the chart, you can see exactly how it was built: the full source for this site is open on
          GitHub.
        </p>
        <p>
          I'm always happy to talk about web and mobile engineering, customer success, or what makes an interface feel
          good to use. The Contact links are the best way to reach me.
        </p>
        <p>
          <a className="contact__link contact__link--github conclusion__source" href={REPO_URL} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} fixedWidth />
            <span>View this site's source</span>
          </a>
        </p>
        <p>
          Thanks,
          <br />
          John
        </p>
      </div>
    </>
  );
}

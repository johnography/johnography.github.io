import React from 'react';
import JohnIcon from '../images/john.jpg';

export default function AboutMe() {
  return (
    <>
      <h3>About Me</h3>
      <div className="container smaller neushadow">
        <p>
          I'm the Director of Customer Success Engineering at a Fortune 500 AI analytics company.
        </p>
        <p>
          Over six years as an engineer, I've focused on building for the web and mobile: front-end web development
          with React, cross-platform apps with React Native, and native iOS and Android apps with Swift and Jetpack
          Compose.
        </p>
        <p>
          Home is the Nevada desert, where I live with my wife, our son, and our dog. Most weekends you'll find us out
          on some adventure, exploring the desert and everything else around Las Vegas.
        </p>
        <p>
          Off the clock, I'm usually making something: tinkering with code, sketching out a design, playing music, or
          shooting and editing video.
        </p>
        {/* <p>
        Please visit my Youtube Channel,{' '}
        <a href="https://www.youtube.com/channel/UCAFYLGn9SpW81Y-qUkb5wUg" target="_blank">
        PNW Tech
        </a>
        , to see more examples of my work and tutorials!
      </p> */}
        <img className="neushadow" src={JohnIcon} alt="John Sullivan" />
      </div>
    </>
  );
}

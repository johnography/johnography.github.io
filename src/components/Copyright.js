import React from 'react';

export default function Copyright() {
  return (
    <>
      <div className="container">
        <p className="centered"> &#169; {new Date().getFullYear()} John Sullivan. All rights reserved.</p>
      </div>
    </>
  );
}

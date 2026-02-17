"use client";

import React from 'react';
import Image from 'next/image';

const ExploreBtn = () => {
  return (
    <button
      type="button"
      className="mt-7 mx-auto explore-btn"
      onClick={() => {
        const el = document.getElementById('events');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <span className="flex items-center gap-2">
        Explore Events
        <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24} />
      </span>
    </button>
  );
};

export default ExploreBtn;

import React from 'react'

// Пример простого Footer
const Footer: React.FC = () => (
  <footer className="bg-primary text-white p-4 mt-auto">
    <div className="max-container mx-auto text-center text-sm">
      © {new Date().getFullYear()} My App. All rights reserved.
    </div>
  </footer>
);


export default Footer
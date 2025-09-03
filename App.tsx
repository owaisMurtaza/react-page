import React, { useState } from 'react';
import './landing.css';

const NexcentLanding = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email) {
      console.log('Email submitted:', email);
      // Handle email submission here
      alert(`Email ${email} submitted successfully!`);
      setEmail('');
    }
  };

  return (
    <div className="bg-gray-50">
      <div className="max-w-sm mx-auto bg-white shadow-lg">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <img 
              alt="Nexcent logo green square with letter N" 
              className="w-6 h-6" 
              src="https://storage.googleapis.com/a1aa/image/364b28fc-570e-4a5b-0ac2-7f9a7b822a2d.jpg"
            />
            <span className="text-sm font-semibold text-gray-700">
              Nexcent
            </span>
          </div>
          <nav className="hidden sm:flex space-x-4 text-xs text-gray-600 font-medium">
            <a className="hover:text-green-600" href="#">Home</a>
            <a className="hover:text-green-600" href="#">About</a>
            <a className="hover:text-green-600" href="#">Community</a>
            <a className="hover:text-green-600" href="#">Blog</a>
            <a className="hover:text-green-600" href="#">Pricing</a>
          </nav>
          <a href="#" className="hidden sm:inline-block btn-register">Register Now →</a>
        </header>

        {/* Hero Section */}
        <section className="px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="max-w-xs sm:max-w-sm">
              <h2 className="text-gray-900 font-semibold text-base leading-5 mb-1">
                Lessons and insights
              </h2>
              <h3 className="text-green-500 font-semibold text-base leading-5 mb-3">
                from 8 years
              </h3>
              <p className="text-gray-600 text-xs leading-4 mb-3">
                All the power your business's knowledge, after so much work!
              </p>
              <button className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-green-600">
                Learn More
              </button>
            </div>
            <img 
              alt="Illustration of a person standing next to a computer screen with green UI elements and gears" 
              className="mt-4 sm:mt-0 w-24 h-20 hero-illustration"
              src="https://storage.googleapis.com/a1aa/image/8dcead31-ba5f-4045-2afc-a87402594c1d.jpg"
            />
          </div>
          <div className="hero-dots text-center" aria-hidden>
            <span className="dot active" />
            <span className="dot" />
            <span className="dot" />
          </div>
        </section>

        {/* Clients Section */}
        <section className="px-4 py-4 text-center">
          <p className="text-gray-500 text-xs mb-1">Our Clients</p>
          <p className="text-gray-400 text-xs mb-3">
            For those who want only well-built software
          </p>
          <div className="flex justify-center space-x-3 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <img 
                key={i}
                alt={`Client logo ${i} black and white`} 
                className="client-logo"
                src={`https://storage.googleapis.com/a1aa/image/${
                  i === 1 ? '84dcff35-41d9-42b9-62d9-cd7e6944162c' :
                  i === 2 ? 'a9c62213-04fb-409e-601c-b8d6855eba01' :
                  i === 3 ? 'c086a5f7-6744-4d4d-676c-d5bbc0e86b2c' :
                  i === 4 ? '3fb7dbe6-d625-472e-a557-102cecf4e56f' :
                  '47d67d38-a168-47ae-23f6-d9ddddf7c6f3'
                }.jpg`}
              />
            ))}
          </div>
          <p className="text-gray-700 text-sm font-semibold mb-3">
            Manage your entire community in a single system
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-600">
            <div>
              <p className="font-semibold text-green-600 mb-1">
                Membership Organizations
              </p>
              <p>Manage memberships, events, and communications with ease.</p>
            </div>
            <div>
              <p className="font-semibold text-green-600 mb-1">
                National Associations
              </p>
              <p>Centralize your data and streamline your association's operations.</p>
            </div>
            <div>
              <p className="font-semibold text-green-600 mb-1">
                Clubs And Groups
              </p>
              <p>Engage your members and grow your community effortlessly.</p>
            </div>
          </div>
        </section>

        {/* Mid Section with Illustration */}
        <section className="px-4 py-4 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <img 
            alt="Illustration of two people interacting with a large mobile device with green UI elements" 
            className="w-20 h-20"
            src="https://storage.googleapis.com/a1aa/image/c7791bb6-922b-4ade-b8fb-0a47cfc58028.jpg"
          />
          <div className="text-sm text-gray-700">
            <p className="mb-2">
              The unseen of spending three years at Pixelgrade
            </p>
            <button className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-green-600">
              Learn More
            </button>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-blue-50 px-4 py-3 text-xs text-gray-600 flex justify-between">
          <div>
            <p className="text-green-600 font-semibold">
              Helping a local business reinvent itself
            </p>
            <p>We helped a local business reinvent itself with a new digital strategy.</p>
          </div>
          <div className="flex space-x-4">
            <div className="text-center">
              <p className="font-semibold text-green-600">2,245,341</p>
              <p>Users</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-green-600">40,328</p>
              <p>Projects</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-green-600">1,926,436</p>
              <p>Downloads</p>
            </div>
          </div>
        </section>

        {/* Footer Info Section */}
        <section className="px-4 py-4 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <img 
            alt="Illustration of a person holding a mobile device with green UI elements" 
            className="w-16 h-20"
            src="https://storage.googleapis.com/a1aa/image/43a72013-97fc-4813-1181-f5620371e446.jpg"
          />
          <div className="text-xs text-gray-700">
            <p className="mb-2">How to design your site footer like we did</p>
            <p className="text-xs text-gray-500">
              Learn the best practices and tips for designing a footer that converts and engages users.
            </p>
            <button className="mt-2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-green-600">
              Learn More
            </button>
          </div>
        </section>

        {/* Tesla Section */}
        <section className="px-4 py-4 bg-blue-50 text-xs text-gray-600">
          <div className="flex items-center space-x-3 mb-2">
            <img 
              alt="Tesla logo blue square" 
              className="w-12 h-12"
              src="https://storage.googleapis.com/a1aa/image/dc3f4342-c0cc-483e-f846-5ee1d10ed13b.jpg"
            />
            <p>
              When many developers recognize the value, a Tesla is a car that is electric, fast, and innovative. 
              Tesla is a leader in the electric vehicle market, pushing the boundaries of technology and sustainability. 
              Their cars are known for their sleek design, long range, and advanced autopilot features.
            </p>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <img 
                  key={i}
                  alt={`Client logo ${i} black and white small`} 
                  className="w-4 h-3"
                  src={`https://storage.googleapis.com/a1aa/image/${
                    i === 1 ? '6b65163d-1fce-4471-0fb4-57ef2b86d8b0' :
                    i === 2 ? '503f9939-c402-4be4-9073-ad7324266e10' :
                    i === 3 ? '9de7ddde-d0e6-40b9-29c2-200147cf3853' :
                    i === 4 ? '1fc3ac02-efd8-465b-c030-9f239f3c8931' :
                    'bb36b000-43f4-4c1d-81dc-d7dd99f02014'
                  }.jpg`}
                />
              ))}
            </div>
            <a className="text-green-600 font-semibold hover:underline" href="#">
              More of customers →
            </a>
          </div>
        </section>

        {/* Marketing Section */}
        <section className="px-4 py-4 text-center text-xs text-gray-700">
          <p className="mb-3 font-semibold">Caring is the new marketing</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                img: 'eccef2a4-7c10-4540-0031-b7da5f00ea04',
                text: 'Creating a flow of work helps your business succeed.'
              },
              {
                img: 'd7680943-0bcb-403b-aaf5-a9f808a31970',
                text: 'Build a user experience that your customers will love.'
              },
              {
                img: '73c0f87d-5e7c-461a-7d27-5780e7a12c39',
                text: 'Recognizing the value of marketing is key to success.'
              },
              {
                img: '8b52d58c-28f0-486c-7ec9-e3145db5fe4d',
                text: 'The right tools make marketing easier and more effective.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white shadow rounded p-2">
                <img 
                  alt={`Person working ${index + 1}`} 
                  className="mb-1 w-full h-10 object-cover rounded"
                  src={`https://storage.googleapis.com/a1aa/image/${item.img}.jpg`}
                />
                <p className="mb-1">{item.text}</p>
                <button className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded hover:bg-green-600">
                  Read more →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="cta-big">
          <div className="container">
            <h2>Pellentesque suscipit<br/>fringilla libero eu.</h2>
            <div style={{marginTop: '1rem'}}>
              <a href="#" className="btn-register">Get a Demo →</a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-xs px-4 py-4">
          <div className="flex justify-between flex-wrap">
            <div className="flex flex-col space-y-2 mb-4 sm:mb-0">
              <div className="flex items-center space-x-2">
                <img 
                  alt="Nexcent logo green square with letter N" 
                  className="w-5 h-5"
                  src="https://storage.googleapis.com/a1aa/image/364b28fc-570e-4a5b-0ac2-7f9a7b822a2d.jpg"
                />
                <span className="font-semibold">Nexcent</span>
              </div>
              <div className="flex space-x-2 text-sm">
                <a aria-label="Facebook" className="hover:text-green-400" href="#">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a aria-label="Twitter" className="hover:text-green-400" href="#">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a aria-label="Instagram" className="hover:text-green-400" href="#">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.489-3.323-1.292C3.809 14.408 3.809 12.017 3.809 12.017s0-2.391 1.317-3.679c.875-.803 2.026-1.292 3.323-1.292 1.297 0 2.448.489 3.323 1.292 1.317 1.288 1.317 3.679 1.317 3.679s0 2.391-1.317 3.679c-.875.803-2.026 1.292-3.323 1.292z"/>
                  </svg>
                </a>
                <a aria-label="LinkedIn" className="hover:text-green-400" href="#">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div className="flex space-x-8 text-xs">
              <div>
                <p className="font-semibold mb-1">Company</p>
                <ul className="space-y-1">
                  <li><a className="hover:underline" href="#">About</a></li>
                  <li><a className="hover:underline" href="#">Careers</a></li>
                  <li><a className="hover:underline" href="#">Press</a></li>
                  <li><a className="hover:underline" href="#">Blog</a></li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Support</p>
                <ul className="space-y-1">
                  <li><a className="hover:underline" href="#">Help Center</a></li>
                  <li><a className="hover:underline" href="#">Terms of Service</a></li>
                  <li><a className="hover:underline" href="#">Legal</a></li>
                  <li><a className="hover:underline" href="#">Privacy Policy</a></li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Stay up to date</p>
                <div className="flex flex-col space-y-1">
                  <input 
                    className="text-black text-xs rounded px-2 py-1" 
                    placeholder="Enter your email" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button 
                    className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-green-600" 
                    onClick={handleSubmit}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default NexcentLanding;
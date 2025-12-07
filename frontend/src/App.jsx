import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Create a simple 3D island component
function Island3D() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[3, 3, 32, 32]} />
        <meshStandardMaterial color="#2E7D32" />
      </mesh>
      <mesh position={[-0.5, 0, -0.5]}>
        <coneGeometry args={[0.3, 0.8, 8]} />
        <meshStandardMaterial color="#388E3C" />
      </mesh>
      <mesh position={[0.5, 0, 0.5]}>
        <coneGeometry args={[0.4, 1, 8]} />
        <meshStandardMaterial color="#43A047" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <planeGeometry args={[8, 8, 1, 1]} />
        <meshStandardMaterial color="#0277BD" />
      </mesh>
    </group>
  );
}

// Create custom marker icon
const createCustomIcon = () => {
  return L.divIcon({
    html: `<div class="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-lg"></div>`,
    iconSize: [24, 24],
    className: 'custom-marker'
  });
};

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const destinations = [
    {
      id: 1,
      name: 'Mount Apo',
      location: 'Davao Region',
      description: 'Highest peak in the Philippines',
      category: 'Adventure',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Siargao Island',
      location: 'Surigao del Norte',
      description: 'Surfing capital of the Philippines',
      category: 'Beach',
      rating: 4.9,
    },
    {
      id: 3,
      name: 'Lake Sebu',
      location: 'South Cotabato',
      description: 'Cultural heritage site',
      category: 'Cultural',
      rating: 4.7,
    },
  ];

  const markers = [
    { name: 'Davao City', position: [7.1907, 125.4553] },
    { name: 'Cagayan de Oro', position: [8.4542, 124.6319] },
    { name: 'General Santos', position: [6.1164, 125.1716] },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-mindanao-green to-mindanao-blue rounded-lg"></div>
              <span className="text-xl font-bold text-gray-800">
                Sub-Saharan<span className="text-mindanao-green">Mindanao</span>
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Explore', 'Destinations'].map((item) => (
                <a key={item} href="#" className="text-gray-700 hover:text-mindanao-green font-medium">
                  {item}
                </a>
              ))}
              <button 
                onClick={() => setIsLoginOpen(true)}
                className="px-4 py-2 text-mindanao-green font-medium hover:bg-mindanao-green/10 rounded-lg"
              >
                Login
              </button>
              <button 
                onClick={() => setIsSignupOpen(true)}
                className="px-4 py-2 bg-mindanao-green text-white font-medium rounded-lg hover:bg-mindanao-green/90"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                Sub-Saharan
                <span className="block text-mindanao-green">Mindanao</span>
                <span className="text-xl md:text-2xl font-normal text-gray-600 mt-2 block">
                  A Cultural Journey
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                Explore the rich cultural heritage, stunning landscapes, and vibrant communities of Mindanao.
              </p>
              <button className="px-8 py-3 bg-mindanao-green text-white font-semibold rounded-lg shadow-lg hover:shadow-xl">
                Start Exploring
              </button>
            </div>
            <div className="h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <Canvas camera={{ position: [4, 4, 4], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Island3D />
                <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
              </Canvas>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Explore Mindanao</h2>
          <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <MapContainer center={[7.5, 124.5]} zoom={7} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {markers.map((marker, index) => (
                <Marker key={index} position={marker.position} icon={createCustomIcon()}>
                  <Popup>{marker.name}</Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Popular Destinations</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <motion.div
                key={destination.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-r from-blue-400 to-green-400"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>
                  <p className="text-gray-600 mt-2">{destination.location}</p>
                  <p className="text-gray-600 mt-4">{destination.description}</p>
                  <div className="flex justify-between items-center mt-6">
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                      {destination.category}
                    </span>
                    <div className="flex items-center">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1 font-bold">{destination.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Go To Sub-Saharan Mindanao. All rights reserved.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsLoginOpen(false)}></div>
          <div className="relative bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6">Login</h2>
            <input type="email" placeholder="Email" className="w-full border rounded-lg p-3 mb-4" />
            <input type="password" placeholder="Password" className="w-full border rounded-lg p-3 mb-6" />
            <button className="w-full bg-mindanao-green text-white py-3 rounded-lg">Sign In</button>
            <button 
              className="absolute top-4 right-4"
              onClick={() => setIsLoginOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {isSignupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsSignupOpen(false)}></div>
          <div className="relative bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6">Create Account</h2>
            <input type="text" placeholder="Full Name" className="w-full border rounded-lg p-3 mb-4" />
            <input type="email" placeholder="Email" className="w-full border rounded-lg p-3 mb-4" />
            <input type="password" placeholder="Password" className="w-full border rounded-lg p-3 mb-6" />
            <button className="w-full bg-mindanao-green text-white py-3 rounded-lg">Sign Up</button>
            <button 
              className="absolute top-4 right-4"
              onClick={() => setIsSignupOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
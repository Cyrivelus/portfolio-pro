import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { API_URL } from '../config';
import { Profile } from '../types';

const Home: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`${API_URL}/public/`);
      const data = await response.json();
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        {/* Profile Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="relative w-64 h-64 rounded-lg overflow-hidden shadow-2xl">
              {profile?.profile_image ? (
                <img
                  src={profile.profile_image}
                  alt={profile.user?.first_name || 'Profile'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                  <span className="text-4xl text-blue-600 font-bold">
                    {profile?.user?.first_name?.[0] || 'D'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {profile?.user?.first_name} {profile?.user?.last_name}
          </h1>
          <h2 className="text-2xl text-blue-600 font-semibold mb-6">
            {profile?.title || 'Full Stack Developer'}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {profile?.short_bio || 'Passionate developer creating amazing web experiences'}
          </p>

          {/* Social Links */}
          <div className="flex space-x-4">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                <FaGithub size={20} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                <FaLinkedin size={20} />
              </a>
            )}
            {profile?.twitter && (
              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                <FaTwitter size={20} />
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="p-3 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                <FaEnvelope size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <h3 className="text-3xl font-bold text-gray-900">
            Bienvenue sur mon portfolio
          </h3>
          <p className="text-lg text-gray-600">
            Je suis un développeur passionné par la création d'applications web modernes
            et performantes. Je combine expertise technique et sens du design pour
            délivrer des solutions qui répondent parfaitement aux besoins des utilisateurs.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">Développement Full Stack</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">Applications React & Django</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">UI/UX Design</span>
            </div>
          </div>

          <div className="flex space-x-4 pt-6">
            <a
              href="/projects"
              className="btn-primary inline-block"
            >
              Voir mes projets
            </a>
            <a
              href="/contact"
              className="btn-secondary inline-block"
            >
              Me contacter
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Featured Projects Preview */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-20"
      >
        <h2 className="section-title text-center">Projets en vedette</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {/* Project cards will be dynamically loaded */}
          <div className="card">
            <div className="h-48 bg-blue-100 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Portfolio Pro</h3>
            <p className="text-gray-600 mb-4">
              Application portfolio développée avec React et Django
            </p>
            <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
              React
            </span>
          </div>
          
          <div className="card">
            <div className="h-48 bg-green-100 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">E-commerce</h3>
            <p className="text-gray-600 mb-4">
              Plateforme e-commerce complète avec système de paiement
            </p>
            <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
              Django
            </span>
          </div>
          
          <div className="card">
            <div className="h-48 bg-purple-100 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Application SaaS</h3>
            <p className="text-gray-600 mb-4">
              Solution SaaS pour la gestion de projets d'équipe
            </p>
            <span className="inline-block bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full">
              Full Stack
            </span>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
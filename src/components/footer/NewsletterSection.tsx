
import React, { useState } from 'react';
import { Button } from '../ui/button';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribed with:', email);
    setEmail('');
  };

  return (
    <div>
      <h3 className="text-xl font-bold mb-2">NOUVEAU SUR CEBLEU ?</h3>
      <p className="mb-4">Abonnez-vous à notre newsletter pour recevoir nos dernières offres !</p>
      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <input 
            type="email" 
            className="bg-white text-gray-800 pl-10 pr-4 py-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-cebleu-gold" 
            placeholder="Entrez votre adresse e-mail" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
        </div>
        <Button type="submit" className="bg-cebleu-gold hover:bg-cebleu-gold-light text-cebleu-dark">
          S'abonner
        </Button>
      </form>
    </div>
  );
};

export default NewsletterSection;

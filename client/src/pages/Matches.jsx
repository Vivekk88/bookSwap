import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';


const Matches = () => {
  const [matches, setMatches] = useState([]);
  const userProfile = JSON.parse(localStorage.getItem('userProfile'));

  useEffect(() => {
    const getMatches = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/books/matches/${userProfile.user._id}`);
      setMatches(data);
    };
    getMatches();
  }, []);

  return (
    <div className="pt-28 px-6 min-h-screen bg-primary">
      <h2 className="text-3xl font-bold text-accent mb-8">Your Matches</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

{matches.map((match) => {
    // Saamne wale bande ko filter karo
    const otherUser = match.users.find(u => u._id !== userProfile.user._id);
    
    return (
        <div key={match._id} className="bg-white p-6 rounded-[2rem] border border-soft flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-brand text-white rounded-full flex items-center justify-center font-bold text-xl">
                    {otherUser?.name[0]}
                </div>
                <div>
                    <h4 className="font-bold text-accent italic">{otherUser?.name}</h4>
                    <p className="text-xs text-accent/50 text-brand">Matched! Click to chat</p>
                </div>
            </div>
            {/* Chat button par click karne par hum chat page par jayenge */}
          <Link to={`/chat/${match._id}`}>
  <button className="p-4 bg-primary text-brand rounded-full hover:bg-brand hover:text-white transition">
    <MessageSquare size={20} />
  </button>
</Link>
        </div>
    );
})}
      </div>
    </div>
  );
};

export default Matches;
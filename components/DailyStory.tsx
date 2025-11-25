import React, { useEffect, useState } from 'react';
import { DailyStory as DailyStoryType } from '../types';
import { fetchDailyStory } from '../services/geminiService';
import { Clock, Share2, Bookmark, ChevronRight, Mail } from 'lucide-react';

const DailyStory: React.FC = () => {
  const [story, setStory] = useState<DailyStoryType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStory = async () => {
      setLoading(true);
      const data = await fetchDailyStory();
      setStory(data);
      setLoading(false);
    };
    loadStory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center space-y-6">
          <div className="w-16 h-16 border-t-4 border-black rounded-full animate-spin"></div>
          <p className="text-sm font-black tracking-[0.2em] animate-pulse">PREPARING EDITION...</p>
        </div>
      </div>
    );
  }

  if (!story) return null;

  return (
    <article className="animate-fade-in pb-20">
      
      {/* Editorial Header Section */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          
          <div className="flex items-center justify-center space-x-3 mb-8">
             <span className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest">Global Briefing</span>
             <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">{story.location}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-black leading-[0.9] mb-8 font-sans">
            {story.headline}
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-500 font-serif font-light leading-relaxed max-w-2xl mx-auto border-t border-black/10 pt-8">
            {story.subheadline}
          </h2>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-4 -mt-12 md:-mt-16 mb-16 relative z-10">
        <div className="aspect-[21/9] w-full overflow-hidden shadow-2xl bg-gray-900">
             <img 
               src="https://picsum.photos/1600/900?grayscale" 
               alt="Story visual" 
               className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-1000"
             />
        </div>
        <div className="flex justify-between items-end mt-4 px-2">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                <span>Live Analysis</span>
            </div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest">
                Photo: Wire / AP
            </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Sidebar (Meta) */}
        <div className="hidden lg:block lg:col-span-2 space-y-8 sticky top-32 self-start">
           <div className="border-t-4 border-black pt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Date</p>
              <p className="font-bold text-sm">{story.date}</p>
           </div>
           <div className="border-t border-gray-200 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Author</p>
              <p className="font-bold text-sm">{story.author}</p>
           </div>
           <div className="border-t border-gray-200 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Read Time</p>
              <p className="font-bold text-sm">{story.readTime}</p>
           </div>
           <div className="pt-8 flex space-x-4">
              <button className="p-2 border border-gray-200 hover:bg-black hover:text-white transition-colors"><Bookmark className="w-4 h-4" /></button>
              <button className="p-2 border border-gray-200 hover:bg-black hover:text-white transition-colors"><Share2 className="w-4 h-4" /></button>
           </div>
        </div>

        {/* Center Content */}
        <div className="lg:col-span-8">
            {/* Mobile Meta */}
            <div className="lg:hidden flex items-center justify-between border-b border-black pb-4 mb-8">
                 <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold text-xs">
                        {story.author.charAt(0)}
                    </div>
                    <div className="text-sm font-bold">{story.author}</div>
                 </div>
                 <div className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                    <Clock className="w-3 h-3 mr-1"/> {story.readTime}
                 </div>
            </div>

            {/* Article Text */}
            <div className="prose prose-xl prose-stone prose-p:font-serif prose-p:text-gray-800 prose-p:leading-loose prose-headings:font-sans prose-headings:font-black prose-headings:tracking-tight max-w-none">
                <p className="lead text-2xl md:text-3xl font-serif text-black leading-normal mb-10 border-l-4 border-black pl-6 italic">
                    {story.content.split('\n\n')[0]}
                </p>
                {story.content.split('\n\n').slice(1).map((paragraph, idx) => (
                    <p key={idx} className="mb-6">
                    {paragraph}
                    </p>
                ))}
            </div>

            {/* Tags */}
            <div className="mt-16 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap gap-3">
                    {story.tags.map(tag => (
                        <span key={tag} className="px-4 py-2 bg-white border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer">
                        {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Author Bio Box */}
            <div className="mt-16 bg-gray-50 p-8 flex items-start space-x-6 border-l-4 border-gray-200">
                <div className="w-16 h-16 bg-gray-200 flex-shrink-0 grayscale">
                    <img src={`https://ui-avatars.com/api/?name=${story.author}&background=000&color=fff`} alt={story.author} className="w-full h-full object-cover"/>
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-2">About {story.author}</h4>
                    <p className="text-sm text-gray-600 font-serif leading-relaxed">
                        Senior correspondent for ACTUALITY based in {story.location}. Focusing on global macro-economics, energy transition, and policy shifts.
                    </p>
                </div>
            </div>
        </div>

        {/* Right Sidebar (Newsletter) */}
        <div className="hidden lg:block lg:col-span-2 sticky top-32 self-start pl-8 border-l border-gray-100">
            <h4 className="font-black text-2xl tracking-tighter mb-4">THE DAILY BRIEF.</h4>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                One story, once a day. No noise. Delivered to your inbox at 6am London time.
            </p>
            <div className="space-y-3">
                <input type="email" placeholder="Email address" className="w-full p-3 bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-black transition-colors" />
                <button className="w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                    Subscribe
                </button>
            </div>
        </div>

      </div>

      {/* Mobile Newsletter (Bottom) */}
      <div className="lg:hidden mt-20 px-4">
         <div className="bg-black text-white p-8 text-center">
            <Mail className="w-8 h-8 mx-auto mb-4" />
            <h3 className="text-2xl font-black mb-2">JOIN 200,000+ READERS</h3>
            <p className="text-sm text-gray-400 mb-6">Get the one story that matters, every morning.</p>
            <div className="flex flex-col space-y-3">
                <input type="email" placeholder="Your email" className="p-3 text-black text-sm" />
                <button className="p-3 bg-white text-black font-bold uppercase tracking-widest text-sm">Subscribe Free</button>
            </div>
         </div>
      </div>

    </article>
  );
};

export default DailyStory;
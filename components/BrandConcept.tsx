import React, { useEffect, useState } from 'react';
import { generateLogoConcepts, generateSocialCoverIdea } from '../services/geminiService';
import { LogoConcept } from '../types';
import { Palette, Type, Layout, Download, RefreshCcw, Monitor, Smartphone, AlignCenter, AlignLeft, AlignRight, Code, FileJson, Settings, FileCode } from 'lucide-react';

const BRIEF_TEXT = `
Nome del brand: ACTUALITY
Tagline: Cutting through the noise, revealing what truly matters.
Identità: Quotidiano online indipendente, una sola notizia al giorno.
Tono: Minimal, Pulito, Indipendente, Autorevole, Contemporaneo, Affidabile.
Stile Logo Richiesto:
- Moderno e minimal
- Tipografico (font-based), niente icone complicate
- Ispirazione: The Guardian, Quartz, Politico, Axios, The Verge
- Font preferiti: Sans-serif moderno, geometrico (Inter, Montserrat, Helvetica)
- Colori: Nero (#000000) e Bianco
Elementi opzionali:
- Linea sottile sotto la parola o la 'A'
- Punto finale (.) per indicare asserzione
- Spaziatura (kerning) pulita ed equilibrata
`;

const BrandConcept: React.FC = () => {
  const [concepts, setConcepts] = useState<LogoConcept[]>([]);
  const [socialCoverIdea, setSocialCoverIdea] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [conceptsData, socialData] = await Promise.all([
      generateLogoConcepts(BRIEF_TEXT),
      generateSocialCoverIdea()
    ]);
    setConcepts(conceptsData);
    setSocialCoverIdea(socialData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const downloadAsJpeg = (svgString: string, filename: string, width: number = 2000, height: number = 600) => {
    let processedSvg = svgString;
    if (!processedSvg.includes('xmlns="http://www.w3.org/2000/svg"')) {
        processedSvg = processedSvg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    canvas.width = width;
    canvas.height = height;

    const svgData = new Blob([processedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgData);

    img.onload = () => {
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const jpegUrl = canvas.toDataURL('image/jpeg', 1.0);
        const link = document.createElement('a');
        link.href = jpegUrl;
        link.download = `${filename}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
    };
    img.src = url;
  };

  const downloadFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // --- CONTENT FOR DEVELOPER FILES ---
  const packageJsonContent = `{
  "name": "actuality-website",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@google/genai": "^0.1.0",
    "lucide-react": "^0.344.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.2.2",
    "vite": "^5.2.0"
  }
}`;

  const viteConfigContent = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});`;

  const tsConfigContent = `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`;

  const metadataContent = `{
  "name": "ACTUALITY",
  "description": "Pure news beyond the noise. A minimalist daily news reader.",
  "requestFramePermissions": []
}`;

  // --- APP ICON & COVERS GENERATORS ---
  const downloadAppIcon = () => {
    const svg = `<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="0" ry="0" fill="#FFFFFF"/>
      <text x="50%" y="50%" dy=".1em" dominant-baseline="middle" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="250" fill="#000000">A.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-app-icon', 2048, 2048);
  };

  const downloadAlternativeCover = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="1580" y="220" dominant-baseline="auto" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="1580" y="300" dominant-baseline="auto" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Cutting through the noise,</text>
      <text x="1580" y="355" dominant-baseline="auto" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">revealing what truly matters.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-cover-en-mobile-safe', 3280, 1712);
  };

  const downloadItalianCover = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="1580" y="220" dominant-baseline="auto" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="1580" y="300" dominant-baseline="auto" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Oltre il rumore,</text>
      <text x="1580" y="355" dominant-baseline="auto" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">riveliamo ciò che conta davvero.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-cover-it-mobile-safe', 3280, 1712);
  };

  const downloadEditorialCoverEnCentered = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="50%" y="340" dominant-baseline="middle" text-anchor="middle" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Cutting through the noise,</text>
      <text x="50%" y="395" dominant-baseline="middle" text-anchor="middle" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">revealing what truly matters.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-en-centered', 3280, 1712);
  };

  const downloadEditorialCoverEnLeft = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="120" y="260" dominant-baseline="middle" text-anchor="start" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="125" y="340" dominant-baseline="middle" text-anchor="start" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Cutting through the noise,</text>
      <text x="125" y="395" dominant-baseline="middle" text-anchor="start" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">revealing what truly matters.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-en-left', 3280, 1712);
  };

  const downloadEditorialCoverEnRight = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="1520" y="260" dominant-baseline="middle" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="1515" y="340" dominant-baseline="middle" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Cutting through the noise,</text>
      <text x="1515" y="395" dominant-baseline="middle" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">revealing what truly matters.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-en-right', 3280, 1712);
  };

  const downloadEditorialCoverItCentered = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="50%" y="260" dominant-baseline="middle" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="50%" y="340" dominant-baseline="middle" text-anchor="middle" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Oltre il rumore,</text>
      <text x="50%" y="395" dominant-baseline="middle" text-anchor="middle" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">riveliamo ciò che conta davvero.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-it-centered', 3280, 1712);
  };

   const downloadEditorialCoverItLeft = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="120" y="260" dominant-baseline="middle" text-anchor="start" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="125" y="340" dominant-baseline="middle" text-anchor="start" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Oltre il rumore,</text>
      <text x="125" y="395" dominant-baseline="middle" text-anchor="start" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">riveliamo ciò che conta davvero.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-it-left', 3280, 1712);
  };

  const downloadEditorialCoverItRight = () => {
    const svg = `<svg viewBox="0 0 1640 856" xmlns="http://www.w3.org/2000/svg">
      <rect width="1640" height="856" fill="#FFFFFF"/>
      <text x="1520" y="260" dominant-baseline="middle" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="900" font-size="150" fill="#000000" letter-spacing="-6">ACTUALITY.</text>
      <text x="1515" y="340" dominant-baseline="middle" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">Oltre il rumore,</text>
      <text x="1515" y="395" dominant-baseline="middle" text-anchor="end" font-family="Merriweather, serif" font-style="italic" font-weight="300" font-size="42" fill="#1a1a1a" letter-spacing="0.5">riveliamo ciò che conta davvero.</text>
    </svg>`;
    downloadAsJpeg(svg, 'actuality-editorial-it-right', 3280, 1712);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-3xl mx-auto mb-16 text-center animate-fade-in">
        <h2 className="text-4xl font-extrabold tracking-tight mb-6 text-black">Brand Identity Concepts</h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Based on the brief for <span className="font-bold text-black">ACTUALITY</span>: A minimalist, international news brand.
          <br />
          <span className="text-sm italic text-gray-400">"Pure news beyond the noise."</span>
        </p>
        <div className="flex flex-wrap justify-center gap-4">
           <div className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm text-xs font-bold uppercase tracking-wider text-gray-900">
             <Palette className="w-4 h-4 mr-2" /> Black & White
           </div>
           <div className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm text-xs font-bold uppercase tracking-wider text-gray-900">
             <Type className="w-4 h-4 mr-2" /> Modern Sans-Serif
           </div>
           <button onClick={fetchData} className="inline-flex items-center px-4 py-2 bg-black text-white rounded-full shadow-sm text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors">
             <RefreshCcw className="w-4 h-4 mr-2" /> Regenerate
           </button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
           {[1, 2, 3, 4, 5].map(i => (
             <div key={i} className="h-96 bg-gray-200 rounded-xl"></div>
           ))}
        </div>
      ) : (
        <div className="space-y-20">
          
          {/* Logo Concepts Grid */}
          <section>
            <h3 className="text-2xl font-bold mb-8 flex items-center"><Type className="w-6 h-6 mr-3"/> Logotype Concepts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {concepts.map((concept, index) => (
                <div key={concept.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1">
                  
                  {/* Logo Preview Area */}
                  <div className="bg-white p-8 border-b border-gray-100 flex items-center justify-center min-h-[200px] relative">
                      <div className="w-full h-full flex items-center justify-center transform hover:scale-105 transition-transform duration-500"
                          dangerouslySetInnerHTML={{ __html: concept.svg }} 
                      />
                      <div className="absolute top-4 left-4 bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                          Option 0{index + 1}
                      </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-black">{concept.title}</h3>
                    <p className="text-sm text-gray-600 mb-6 leading-relaxed flex-grow">{concept.description}</p>
                    
                    <div className="space-y-2 pt-4 border-t border-gray-100 text-xs">
                      <div className="flex items-center text-gray-500">
                        <Type className="w-3 h-3 mr-2 text-black" />
                        <span>{concept.fontSuggestion}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Layout className="w-3 h-3 mr-2 text-black" />
                        <span>{concept.visualMetaphor}</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
                      <button 
                          // High Res Download: 4000x1200
                          onClick={() => downloadAsJpeg(concept.svg, `actuality-logo-${index+1}`, 4000, 1200)}
                          className="w-full py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 transition-colors flex items-center justify-center rounded-lg shadow-md active:scale-95"
                      >
                          <Download className="w-3 h-3 mr-2" /> Download High-Res JPEG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contextual Applications */}
          <section>
             <h3 className="text-2xl font-bold mb-8 flex items-center"><Smartphone className="w-6 h-6 mr-3"/> Social Media & Apps (Mobile Optimized)</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* App Icon Preview */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl flex flex-col items-center justify-between shadow-lg">
                    <div className="w-full text-center">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-8">Social / App Icon</h4>
                      <div className="w-32 h-32 bg-white border border-gray-200 rounded-2xl flex items-center justify-center text-black text-6xl font-black shadow-lg font-sans mx-auto transform hover:rotate-3 transition-transform">
                          A.
                      </div>
                      <p className="text-center mt-6 text-sm text-gray-500 max-w-xs mx-auto">Clean white background with high-contrast typography.</p>
                    </div>
                    <button 
                      onClick={downloadAppIcon}
                      className="mt-8 w-full py-3 bg-gray-100 text-black font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition-colors flex items-center justify-center rounded-lg active:scale-95"
                    >
                      <Download className="w-3 h-3 mr-2" /> Download Icon (2048px)
                    </button>
                </div>

                {/* Social Cover (EN) */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex flex-col justify-between">
                    <div className="w-full">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 text-center">Cover (EN) - Right Aligned</h4>
                      <div className="w-full aspect-[16/9] bg-white text-black border border-gray-200 rounded-lg overflow-hidden relative group flex flex-col justify-start pt-6 items-end pr-8 shadow-sm">
                          <div className="relative z-10 text-right">
                              <h2 className="text-5xl font-black tracking-tighter mb-2 leading-none">ACTUALITY.</h2>
                              <p className="text-sm font-serif italic font-light text-gray-600 leading-tight">
                                  Cutting through the noise,<br/>
                                  revealing what truly matters.
                              </p>
                          </div>
                          <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border border-gray-200 border-dashed flex items-center justify-center">
                            <span className="text-[8px] text-gray-300">Pic</span>
                          </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={downloadAlternativeCover}
                      className="mt-8 w-full py-3 bg-gray-100 text-black font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition-colors flex items-center justify-center rounded-lg active:scale-95"
                    >
                      <Download className="w-3 h-3 mr-2" /> Download HQ (3280px)
                    </button>
                </div>

                {/* Social Cover (IT) */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex flex-col justify-between">
                    <div className="w-full">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 text-center">Cover (IT) - Right Aligned</h4>
                      <div className="w-full aspect-[16/9] bg-white text-black border border-gray-200 rounded-lg overflow-hidden relative group flex flex-col justify-start pt-6 items-end pr-8 shadow-sm">
                          <div className="relative z-10 text-right">
                              <h2 className="text-5xl font-black tracking-tighter mb-2 leading-none">ACTUALITY.</h2>
                              <p className="text-sm font-serif italic font-light text-gray-600 leading-tight">
                                  Oltre il rumore,<br/>
                                  riveliamo ciò che conta davvero.
                              </p>
                          </div>
                          <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border border-gray-200 border-dashed flex items-center justify-center">
                            <span className="text-[8px] text-gray-300">Pic</span>
                          </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={downloadItalianCover}
                      className="mt-8 w-full py-3 bg-gray-100 text-black font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition-colors flex items-center justify-center rounded-lg active:scale-95"
                    >
                      <Download className="w-3 h-3 mr-2" /> Download HQ (3280px)
                    </button>
                </div>
            </div>
          </section>

          {/* Editorial / Standard Applications */}
          <section>
             <h3 className="text-2xl font-bold mb-8 flex items-center"><Monitor className="w-6 h-6 mr-3"/> Editorial Headers (Standard Layouts)</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* English Centered */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignCenter className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">English (Centered)</h4>
                        <p className="text-xs text-gray-500">Standard editorial layout. Symmetrical.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverEnCentered}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

                {/* English Left */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignLeft className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">English (Left)</h4>
                        <p className="text-xs text-gray-500">Traditional news header layout.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverEnLeft}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

                 {/* English Right */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignRight className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">English (Right)</h4>
                        <p className="text-xs text-gray-500">Alternative alignment.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverEnRight}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

                {/* Italian Centered */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignCenter className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Italian (Centered)</h4>
                        <p className="text-xs text-gray-500">Layout editoriale classico. Simmetrico.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverItCentered}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

                {/* Italian Left */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignLeft className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Italian (Left)</h4>
                        <p className="text-xs text-gray-500">Layout testata giornalistica.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverItLeft}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

                {/* Italian Right */}
                <div className="bg-white border border-gray-100 p-8 rounded-xl shadow-lg flex items-center justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="bg-gray-50 p-3 rounded-full">
                        <AlignRight className="w-6 h-6 text-black"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Italian (Right)</h4>
                        <p className="text-xs text-gray-500">Allineamento a destra.</p>
                      </div>
                   </div>
                   <button 
                      onClick={downloadEditorialCoverItRight}
                      className="px-6 py-3 bg-black text-white font-bold uppercase tracking-widest text-[10px] hover:bg-gray-800 rounded-lg flex items-center"
                    >
                      <Download className="w-4 h-4 mr-2" /> Download
                    </button>
                </div>

             </div>
          </section>

          {/* DEVELOPER EXPORT SECTION */}
          <section className="bg-black text-white p-8 rounded-xl mt-12 border-4 border-gray-900">
            <h3 className="text-2xl font-bold mb-4 flex items-center"><Code className="w-6 h-6 mr-3"/> Developer Export (For Vercel)</h3>
            <p className="mb-8 text-gray-400 text-sm max-w-2xl">
                Ready to go live? Download these configuration files. You must place them in the <strong>root folder</strong> of your project alongside the code before uploading to GitHub.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button 
                  onClick={() => downloadFile('package.json', packageJsonContent)}
                  className="px-6 py-4 bg-white text-black font-bold font-mono text-xs rounded hover:bg-gray-200 transition-colors flex items-center justify-center border border-transparent hover:border-white"
                >
                  <FileJson className="w-4 h-4 mr-2" /> package.json
                </button>
                <button 
                  onClick={() => downloadFile('vite.config.ts', viteConfigContent)}
                  className="px-6 py-4 bg-gray-900 text-white font-bold font-mono text-xs rounded hover:bg-gray-800 transition-colors flex items-center justify-center border border-gray-800 hover:border-white"
                >
                  <Settings className="w-4 h-4 mr-2" /> vite.config.ts
                </button>
                <button 
                  onClick={() => downloadFile('tsconfig.json', tsConfigContent)}
                  className="px-6 py-4 bg-gray-900 text-white font-bold font-mono text-xs rounded hover:bg-gray-800 transition-colors flex items-center justify-center border border-gray-800 hover:border-white"
                >
                  <FileCode className="w-4 h-4 mr-2" /> tsconfig.json
                </button>
                <button 
                  onClick={() => downloadFile('metadata.json', metadataContent)}
                  className="px-6 py-4 bg-gray-900 text-white font-bold font-mono text-xs rounded hover:bg-gray-800 transition-colors flex items-center justify-center border border-gray-800 hover:border-white"
                >
                  <FileJson className="w-4 h-4 mr-2" /> metadata.json
                </button>
            </div>
          </section>

        </div>
      )}
    </div>
  );
};

export default BrandConcept;

import React, { useState } from 'react';
import { ProfileData } from '../types';

interface GithubReadmeExporterProps {
  data: ProfileData;
}

const GithubReadmeExporter: React.FC<GithubReadmeExporterProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const markdown = `
# 🌸 Hi there, I'm ${data.name.split(' ')[0]}!

<p align="center">
  <img src="https://capsule-render.vercel.app/render?type=soft&color=C08497&height=150&section=header&text=${data.name.replace(/ /g, '%20')}&fontSize=50&fontAlignY=45" />
</p>

### 👩‍💻 About Me
I'm an **Information Technology Student** at **${data.education[0].school}** driven by curiosity and a passion for technology. I enjoy architecting sophisticated digital solutions and solving complex logic problems.

- 🔭 I’m currently completing my **${data.education[0].degree}**
- 🌱 I recently completed an **IT Support Internship** at the City Government of San Juan.
- 💻 Experienced in **Windows OS management, Hardware troubleshooting, and Web/App Logic**.
- ⚡ I value professional growth, reliability, and precision in every project.

### 🛠️ Tech Stack
<p align="left">
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white" />
  <img src="https://img.shields.io/badge/.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" />
  <img src="https://img.shields.io/badge/Visual_Studio-5C2D91?style=for-the-badge&logo=visual-studio&logoColor=white" />
  <img src="https://img.shields.io/badge/Canva-00C4CC?style=for-the-badge&logo=canva&logoColor=white" />
</p>

### 📉 GitHub Stats
<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=YOUR_GITHUB_USERNAME&show_icons=true&theme=rose-gold&bg_color=121212&title_color=C08497&text_color=e5e7eb" />
</p>

### 📫 Let's Connect!
- 📧 Email: [${data.email}](mailto:${data.email})
- 📍 San Juan City, Metro Manila

---
*Sophisticated IT Portfolio* 💼
  `.trim();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 border border-stone-100 dark:border-stone-800 shadow-sm space-y-8 transition-colors">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="serif text-3xl font-bold text-stone-800 dark:text-stone-50">GitHub Identity</h2>
          <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Sophisticated markdown for your profile.</p>
        </div>
        <button 
          onClick={copyToClipboard}
          className={`px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
            copied ? 'bg-green-500 text-white' : 'bg-rose-dusty dark:bg-mauve-600 text-white hover:opacity-90'
          }`}
        >
          {copied ? (
            <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg> Copied!</>
          ) : (
            <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg> Copy Markdown</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">Source Code</h3>
          <div className="bg-stone-50 dark:bg-stone-950 rounded-2xl p-6 overflow-x-auto border border-stone-100 dark:border-stone-800 font-mono text-xs text-stone-600 dark:text-stone-400 h-[500px]">
            <pre>{markdown}</pre>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">Visual Preview</h3>
          <div className="bg-[#FAF9F6] dark:bg-[#121212] rounded-2xl p-6 border border-stone-200 dark:border-stone-800 min-h-[500px] prose dark:prose-invert prose-sm max-w-none shadow-inner">
            <div className="bg-rose-dusty dark:bg-mauve-800 text-white text-center py-8 rounded-xl mb-6">
              <h1 className="text-2xl font-bold !m-0">{data.name}</h1>
              <p className="text-[10px] uppercase tracking-widest opacity-80 !m-0">IT Professional</p>
            </div>
            
            <h4 className="font-bold border-b border-stone-200 dark:border-stone-800 pb-1 mb-2">👩‍💻 About Me</h4>
            <p className="text-stone-600 dark:text-stone-400 text-xs mb-4">I'm an IT Student at Quezon City University with hands-on experience in IT Support and systems management...</p>

            <h4 className="font-bold border-b border-stone-200 dark:border-stone-800 pb-1 mb-2">🛠️ Tools</h4>
            <div className="flex gap-2 mb-4">
               <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[9px] font-bold">JAVA</span>
               <span className="bg-purple-600 text-white px-2 py-0.5 rounded text-[9px] font-bold">PHP</span>
               <span className="bg-stone-800 text-white px-2 py-0.5 rounded text-[9px] font-bold">WINDOWS OS</span>
            </div>

            <div className="bg-stone-100 dark:bg-stone-800/50 h-32 rounded-xl flex items-center justify-center text-stone-400 dark:text-stone-500 text-xs italic">
              [GitHub Stats Dashboard Widget]
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GithubReadmeExporter;

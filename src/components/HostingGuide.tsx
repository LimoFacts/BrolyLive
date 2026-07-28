import React, { useState } from 'react';
import { Globe, Code2, Copy, Check, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';

export const HostingGuide: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);

  const currentAppUrl = typeof window !== 'undefined' ? window.location.origin : 'https://your-app-url.run.app';

  const iframeSnippet = `<iframe 
  src="${currentAppUrl}" 
  width="100%" 
  height="700px" 
  style="border:none; border-radius:12px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);" 
  allow="camera; microphone; display-capture; autoplay; fullscreen" 
  title="PakSaudi Video Calling App">
</iframe>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(iframeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Overview Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/70 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Free Hosting & Embedding Guide</h1>
            <p className="text-xs text-slate-400">
              How to embed or host this video calling app on Blogspot, WordPress, or GitHub Pages
            </p>
          </div>
        </div>

        {/* Comparison Box */}
        <div className="mt-4 p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-300 space-y-2">
          <p>
            <strong className="text-emerald-400 font-semibold">Which platform is best?</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-300 text-xs">
            <li>
              <strong className="text-white">GitHub Pages / Vercel:</strong> <span className="text-emerald-300 font-medium">BEST overall</span> for hosting the full application source code for 100% free with unlimited traffic.
            </li>
            <li>
              <strong className="text-white">WordPress:</strong> <span className="text-emerald-300 font-medium">BEST for WordPress blogs</span> — simply paste the embed code below into a Custom HTML block.
            </li>
            <li>
              <strong className="text-white">Blogspot (Blogger):</strong> <span className="text-emerald-300 font-medium">BEST for Blogger sites</span> — switch post editor to "HTML View" and paste the iframe snippet.
            </li>
          </ul>
        </div>
      </div>

      {/* Embed Code Snippet */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-400" />
            <span>Ready-to-Use Embed Code (HTML iFrame)</span>
          </h2>

          <button
            onClick={handleCopyCode}
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg shadow flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Code Copied!' : 'Copy Embed Code'}</span>
          </button>
        </div>

        <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap select-all">
          {iframeSnippet}
        </pre>
      </div>

      {/* Step by Step Guides for Each Platform */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Blogspot / Blogger */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-orange-950/80 text-orange-400 border border-orange-500/30 rounded-lg text-xs font-bold">
              BLOGGER
            </span>
            <h3 className="font-bold text-white text-sm">Blogspot Setup</h3>
          </div>
          <ol className="list-decimal pl-4 text-xs text-slate-300 space-y-2">
            <li>Log into your Blogger dashboard and create a new Post or Page.</li>
            <li>Click the pencil icon in top left and select <strong>"HTML View"</strong>.</li>
            <li>Paste the iframe embed code snippet above.</li>
            <li>Click <strong>Publish</strong>. Your readers can now make video calls directly on your Blogspot site!</li>
          </ol>
        </div>

        {/* WordPress */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-950/80 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-bold">
              WORDPRESS
            </span>
            <h3 className="font-bold text-white text-sm">WordPress Setup</h3>
          </div>
          <ol className="list-decimal pl-4 text-xs text-slate-300 space-y-2">
            <li>Open your WordPress page/post editor.</li>
            <li>Add a new block and search for <strong>"Custom HTML"</strong>.</li>
            <li>Paste the copied iframe snippet into the block.</li>
            <li>Click <strong>Publish</strong>. Your video calling app is now live on your WordPress site!</li>
          </ol>
        </div>

        {/* GitHub Pages / Vercel */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-purple-950/80 text-purple-400 border border-purple-500/30 rounded-lg text-xs font-bold">
              GITHUB
            </span>
            <h3 className="font-bold text-white text-sm">GitHub Pages / Vercel</h3>
          </div>
          <ol className="list-decimal pl-4 text-xs text-slate-300 space-y-2">
            <li>Push the project files to a GitHub repository.</li>
            <li>In GitHub repo settings, enable <strong>GitHub Pages</strong> or connect repo to <strong>Vercel / Render</strong>.</li>
            <li>Get a free custom domain URL (e.g. <code>myvideoapp.vercel.app</code>) for 100% free hosting.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

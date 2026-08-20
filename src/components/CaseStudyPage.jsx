import React, { useState, useRef, useEffect } from 'react';

export default function CaseStudyPage({ caseStudy, allCaseStudies, onSelectCaseStudy, onBackToHome }) {
  const [likes, setLikes] = useState(caseStudy.initialLikes);
  const [hasLiked, setHasLiked] = useState(false);
  const [activeLightboxImg, setActiveLightboxImg] = useState(null);
  const galleryRef = useRef(null);

  // Load saved like state from localStorage
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const likedStorageKey = `liked_casestudy_${caseStudy.id}`;
    const countStorageKey = `like_count_casestudy_${caseStudy.id}`;

    const isLiked = localStorage.getItem(likedStorageKey) === 'true';
    const savedCount = localStorage.getItem(countStorageKey);

    setHasLiked(isLiked);
    if (savedCount) {
      setLikes(parseInt(savedCount, 10));
    } else {
      setLikes(caseStudy.initialLikes);
    }
  }, [caseStudy]);

  const handleLike = () => {
    const likedStorageKey = `liked_casestudy_${caseStudy.id}`;
    const countStorageKey = `like_count_casestudy_${caseStudy.id}`;

    let newCount = likes;
    let newLikedState = !hasLiked;

    if (newLikedState) {
      newCount += 1;
    } else {
      newCount = Math.max(caseStudy.initialLikes, newCount - 1);
    }

    setHasLiked(newLikedState);
    setLikes(newCount);
    localStorage.setItem(likedStorageKey, newLikedState.toString());
    localStorage.setItem(countStorageKey, newCount.toString());
  };

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Find index for next/prev navigation
  const currentIndex = allCaseStudies.findIndex((item) => item.id === caseStudy.id);
  const prevCaseStudy = currentIndex > 0 ? allCaseStudies[currentIndex - 1] : allCaseStudies[allCaseStudies.length - 1];
  const nextCaseStudy = currentIndex < allCaseStudies.length - 1 ? allCaseStudies[currentIndex + 1] : allCaseStudies[0];

  if (caseStudy.underDevelopment) {
    return (
      <div className="min-h-screen bg-[#020617] text-[#dae2fd] pb-24 pt-20">
        <div className="sticky top-16 z-40 bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/10 py-3 px-6 shadow-md">
          <div className="max-w-[1200px] mx-auto flex items-center justify-between">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 font-code-label text-sm font-bold text-primary hover:text-white transition-colors bg-white/5 hover:bg-primary/20 px-4 py-2 rounded-lg border border-primary/30"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Back to Portfolio
            </button>
            <span className="hidden sm:block font-code-label text-xs text-on-surface-variant uppercase tracking-wider">
              Case Study {currentIndex + 1} of {allCaseStudies.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectCaseStudy(prevCaseStudy.id)}
                className="p-2 rounded-lg bg-surface-container-high border border-white/10 hover:border-primary text-on-surface-variant hover:text-primary transition-all"
                title={`Previous: ${prevCaseStudy.title}`}
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <button
                onClick={() => onSelectCaseStudy(nextCaseStudy.id)}
                className="p-2 rounded-lg bg-surface-container-high border border-white/10 hover:border-primary text-on-surface-variant hover:text-primary transition-all"
                title={`Next: ${nextCaseStudy.title}`}
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 mt-8">
          <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
            <span className="material-symbols-outlined text-6xl text-primary animate-spin">progress_activity</span>
            <div className="space-y-3">
              <p className="font-code-label text-xs text-primary uppercase tracking-[0.3em]">Project Status</p>
              <h1 className="font-display-lg text-3xl sm:text-5xl font-bold tracking-tight text-white">Project Under Development</h1>
              <p className="font-body-lg text-lg text-on-surface-variant max-w-xl">
                {/* {caseStudy.title} */}
                currently being built. The full case study will be available soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-[#dae2fd] pb-24 pt-20">
      {/* Top Sticky Navigation Bar */}
      <div className="sticky top-16 z-40 bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/10 py-3 px-6 shadow-md">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 font-code-label text-sm font-bold text-primary hover:text-white transition-colors bg-white/5 hover:bg-primary/20 px-4 py-2 rounded-lg border border-primary/30"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to Portfolio
          </button>

          {/* Quick Case Study Selector / Counter */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider">
              Case Study {currentIndex + 1} of {allCaseStudies.length}
            </span>
            <div className="flex gap-1">
              {allCaseStudies.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => onSelectCaseStudy(cs.id)}
                  title={cs.title}
                  className={`h-2 rounded-full transition-all ${cs.id === caseStudy.id ? 'w-6 bg-primary' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Next / Prev Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectCaseStudy(prevCaseStudy.id)}
              className="p-2 rounded-lg bg-surface-container-high border border-white/10 hover:border-primary text-on-surface-variant hover:text-primary transition-all flex items-center gap-1 font-code-label text-xs"
              title={`Previous: ${prevCaseStudy.title}`}
            >
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
              <span className="hidden md:inline">Prev</span>
            </button>
            <button
              onClick={() => onSelectCaseStudy(nextCaseStudy.id)}
              className="p-2 rounded-lg bg-surface-container-high border border-white/10 hover:border-primary text-on-surface-variant hover:text-primary transition-all flex items-center gap-1 font-code-label text-xs"
              title={`Next: ${nextCaseStudy.title}`}
            >
              <span className="hidden md:inline">Next</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 mt-8 space-y-12">
        {/* Header Breadcrumb & Category */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-code-label text-xs font-semibold uppercase tracking-widest">
            <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
            {caseStudy.category}
          </div>
          <h1 className="font-display-lg text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            {caseStudy.title}
          </h1>
          <p className="font-body-lg text-lg sm:text-xl text-on-surface-variant max-w-3xl">
            {caseStudy.subtitle}
          </p>
        </div>

        {/* 1. Main Landscape Hero Image Section */}
        <div className="relative glass-card rounded-2xl overflow-hidden border-primary/20 shadow-2xl group">
          <div className="aspect-[16/9] w-full relative overflow-hidden bg-slate-900">
            <img
              src={caseStudy.coverLandscape}
              alt={caseStudy.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/30 to-transparent"></div>

            {/* Live Indicator Badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-code-label text-xs text-white font-medium">Live Website Available</span>
            </div>

            {/* Bottom Hero Overlay */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-1 max-w-xl">
                <span className="font-code-label text-xs text-primary uppercase tracking-widest font-semibold">Architectural Highlight</span>
                <p className="text-white font-body-md text-base sm:text-lg font-medium drop-shadow-md">
                  "{caseStudy.heroTagline}"
                </p>
              </div>

              {/* Action Buttons Row: Visit Website & Interactive Like */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Visit Live Website Button */}
                {caseStudy.liveUrl && (
                  <a
                    href={caseStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-on-primary font-bold px-6 py-3 rounded-xl hover:shadow-[0_0_25px_rgba(142,213,255,0.5)] transition-all active:scale-95 text-sm"
                  >
                    <span>Reach Live Website</span>
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                )}

                {/* Interactive Like Button */}
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-code-label text-sm font-bold border transition-all active:scale-90 ${hasLiked
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                    : 'bg-white/10 border-white/15 text-white hover:bg-white/20 hover:border-rose-400/40'
                    }`}
                >
                  <span className={`material-symbols-outlined text-[20px] transition-transform ${hasLiked ? 'text-rose-500 scale-125' : ''}`}>
                    favorite
                  </span>
                  <span>{likes} Likes</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Spec Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-xl border-white/5 space-y-1">
            <span className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider block">Role</span>
            <span className="font-body-md text-base font-bold text-white">{caseStudy.role}</span>
          </div>
          <div className="glass-card p-5 rounded-xl border-white/5 space-y-1">
            <span className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider block">Timeline</span>
            <span className="font-body-md text-base font-bold text-white">{caseStudy.timeline}</span>
          </div>
          <div className="glass-card p-5 rounded-xl border-white/5 space-y-1">
            <span className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider block">Target Stack</span>
            <span className="font-body-md text-base font-bold text-primary">MERN Architecture</span>
          </div>
          <div className="glass-card p-5 rounded-xl border-white/5 space-y-1">
            <span className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider block">Live Status</span>
            <span className="font-body-md text-base font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Active Production
            </span>
          </div>
        </div>

        {/* Metrics Banner */}
        {caseStudy.metrics && caseStudy.metrics.length > 0 && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl border-primary/20 bg-primary/5">
            <h3 className="font-code-label text-xs text-primary uppercase tracking-widest font-semibold mb-6">
              Verified Performance Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {caseStudy.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-display-lg text-2xl sm:text-4xl font-extrabold text-white neo-gradient-text">
                    {m.value}
                  </div>
                  <div className="font-code-label text-xs text-on-surface-variant uppercase tracking-wider">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Executive Overview & Problem / Solution Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Description */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass-card p-8 rounded-2xl space-y-4 border-white/5">
              <h2 className="font-headline-sm text-2xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">description</span>
                Executive Summary
              </h2>
              <p className="font-body-md text-base text-on-surface-variant leading-relaxed">
                {caseStudy.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem Card */}
              <div className="glass-card p-6 rounded-xl border-amber-500/20 bg-amber-500/5 space-y-3">
                <h3 className="font-headline-sm text-lg font-bold text-amber-400 flex items-center gap-2">
                  <span className="material-symbols-outlined">warning</span>
                  The Problem
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>

              {/* Solution Card */}
              <div className="glass-card p-6 rounded-xl border-emerald-500/20 bg-emerald-500/5 space-y-3">
                <h3 className="font-headline-sm text-lg font-bold text-emerald-400 flex items-center gap-2">
                  <span className="material-symbols-outlined">task_alt</span>
                  The Solution
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Tech Stack Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8 rounded-2xl border-white/5 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="font-headline-sm text-xl font-bold text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">layers</span>
                  Technology Stack
                </h2>
                <span className="font-code-label text-xs text-primary uppercase">
                  {caseStudy.techStack.length} Technologies
                </span>
              </div>

              <div className="space-y-4">
                {caseStudy.techStack.map((tech, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-white/5 hover:border-primary/30 transition-all">
                    <div>
                      <div className="font-body-md text-sm font-bold text-white">{tech.name}</div>
                      <div className="font-code-label text-[11px] text-on-surface-variant">{tech.level}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 font-code-label text-[10px] text-primary uppercase">
                      {tech.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Features Breakdown */}
        {caseStudy.keyFeatures && (
          <div className="space-y-6">
            <h2 className="font-headline-sm text-2xl font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">verified</span>
              Key Technical Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudy.keyFeatures.map((feat, idx) => (
                <div key={idx} className="glass-card p-6 rounded-xl border-white/5 space-y-2 hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary font-code-label font-bold flex items-center justify-center text-sm border border-primary/20">
                      0{idx + 1}
                    </span>
                    <h3 className="font-headline-sm text-lg font-bold text-white">{feat.title}</h3>
                  </div>
                  <p className="font-body-md text-sm text-on-surface-variant pl-11">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Horizontal Images Scroll Section (Demo Images) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-code-label text-xs uppercase tracking-widest font-semibold mb-1">
                <span className="material-symbols-outlined text-[16px]">gallery_thumbnail</span>
                Interactive Demo Gallery
              </div>
              <h2 className="font-headline-sm text-2xl font-bold text-white">
                Application Screenshots &amp; Interface Demo
              </h2>
            </div>

            {/* Scroll Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollGallery('left')}
                className="w-10 h-10 rounded-xl bg-surface-container-high border border-white/10 hover:border-primary flex items-center justify-center text-white hover:text-primary transition-all active:scale-95"
                title="Scroll Left"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button
                onClick={() => scrollGallery('right')}
                className="w-10 h-10 rounded-xl bg-surface-container-high border border-white/10 hover:border-primary flex items-center justify-center text-white hover:text-primary transition-all active:scale-95"
                title="Scroll Right"
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Gallery Container */}
          <div
            ref={galleryRef}
            className="gallery-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 scroll-smooth"
          >
            {caseStudy.demoGallery.map((demo, idx) => (
              <div
                key={idx}
                onClick={() => setActiveLightboxImg(demo)}
                className="flex-none w-[320px] sm:w-[460px] snap-start glass-card rounded-2xl overflow-hidden border-white/10 hover:border-primary/50 transition-all cursor-pointer group space-y-0"
              >
                <div className="aspect-[16/10] w-full relative overflow-hidden bg-slate-900">
                  <img
                    src={demo.url}
                    alt={demo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 font-code-label text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">zoom_in</span> Click to Enlarge
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 font-code-label text-xs text-primary font-bold">
                    Demo #{idx + 1}
                  </div>
                </div>
                <div className="p-4 bg-surface-container-lowest border-t border-white/5">
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant font-medium line-clamp-2">
                    {demo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Bottom Live Website Reach CTA Banner */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border-primary/30 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent relative overflow-hidden text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display-lg text-2xl sm:text-4xl font-bold text-white">
              Ready to Explore the Live Project?
            </h2>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant">
              Experience the real-time speed, interactive visualizations, and fluid user experience built into this MERN stack case study.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              {caseStudy.liveUrl && (
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-primary text-on-primary font-bold px-8 py-4 rounded-xl text-base shadow-[0_0_25px_rgba(142,213,255,0.4)] hover:bg-primary/90 transition-all active:scale-95"
                >
                  <span>Launch Live Website</span>
                  <span className="material-symbols-outlined text-[20px]">launch</span>
                </a>
              )}

              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold border text-base transition-all active:scale-95 ${hasLiked
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }`}
              >
                <span className="material-symbols-outlined text-[20px] text-rose-500">favorite</span>
                <span>{hasLiked ? 'Appreciated!' : 'Like Case Study'} ({likes})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Switch Case Study Navigation Footer */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            onClick={() => onSelectCaseStudy(prevCaseStudy.id)}
            className="flex items-center gap-3 p-4 rounded-xl glass-card border-white/10 hover:border-primary text-left w-full sm:w-auto transition-all group"
          >
            <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <div>
              <span className="font-code-label text-[10px] text-on-surface-variant uppercase block">Previous Case Study</span>
              <span className="font-body-md text-sm font-bold text-white">{prevCaseStudy.title}</span>
            </div>
          </button>

          <button
            onClick={() => onSelectCaseStudy(nextCaseStudy.id)}
            className="flex items-center gap-3 p-4 rounded-xl glass-card border-white/10 hover:border-primary text-right w-full sm:w-auto transition-all group justify-end"
          >
            <div>
              <span className="font-code-label text-[10px] text-on-surface-variant uppercase block">Next Case Study</span>
              <span className="font-body-md text-sm font-bold text-white">{nextCaseStudy.title}</span>
            </div>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Lightbox Image Preview Modal */}
      {activeLightboxImg && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveLightboxImg(null)}
        >
          <button
            onClick={() => setActiveLightboxImg(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
          <div
            className="max-w-5xl max-h-[90vh] space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxImg.url}
              alt={activeLightboxImg.caption}
              className="max-w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl border border-white/10 mx-auto"
            />
            <p className="font-body-md text-sm sm:text-base text-white/90 font-medium">
              {activeLightboxImg.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, MouseEvent } from "react";

export default function StudyMaterial() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [isWhatsappExpanded, setIsWhatsappExpanded] = useState(false);
  const [isSqlExpanded, setIsSqlExpanded] = useState(false);
  const [isDeliveryExpanded, setIsDeliveryExpanded] = useState(false);
  const [isSeoExpanded, setIsSeoExpanded] = useState(false);
  const [isDbExpanded, setIsDbExpanded] = useState(false);
  const [isTechStackExpanded, setIsTechStackExpanded] = useState(false);
  const [isAiToolkitExpanded, setIsAiToolkitExpanded] = useState(false);
  const [isSeo2025Expanded, setIsSeo2025Expanded] = useState(false);
  const [isHelpfulLinksExpanded, setIsHelpfulLinksExpanded] = useState(false);
  const [isJsGamesExpanded, setIsJsGamesExpanded] = useState(false);

  // Zoom state
  const [zoomScale, setZoomScale] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const openPreview = (imgSrc: string) => {
    setPreviewImage(imgSrc);
    setZoomScale(1);
    setPanPosition({ x: 0, y: 0 });
    setIsPreviewOpen(true);
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.5, 0.5));
  };

  const handleZoomReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: MouseEvent) => {
    if (zoomScale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && zoomScale > 1) {
      setPanPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen p-8 md:p-24 text-white relative z-10 pt-32 md:pt-40">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[30rem] h-[30rem] bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-blue-500 opacity-15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }}></div>
        <div className="absolute top-[50%] left-[40%] w-[50rem] h-[50rem] bg-indigo-700 opacity-10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400">
          Study Material
        </h1>
        <p className="text-xl text-gray-300 mb-12">
          Welcome to your learning hub! Here you'll find all the resources you need.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* WhatsApp Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsWhatsappExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-teal-400">How WhatsApp Works</h2>
              <p className="text-gray-400">Learn about end-to-end encryption, the Signal Protocol, and system architecture.</p>
            </div>
            <div className="mt-4 text-teal-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* SQL Injection Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsSqlExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-red-400">🔐 SQL Injection Attack Types</h2>
              <p className="text-gray-400">From basic tautology to advanced blind SQLi techniques. Learn how attackers exploit databases.</p>
            </div>
            <div className="mt-4 text-red-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* Real-time Delivery Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsDeliveryExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-orange-400">🗺️ Real-time Delivery Tracking</h2>
              <p className="text-gray-400">The "magic" of watching your delivery partner move in real-time. GPS → WebSocket → App.</p>
            </div>
            <div className="mt-4 text-orange-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* SEO Terms Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsSeoExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-purple-400">🔍 15 Essential Terms of SEO</h2>
              <p className="text-gray-400">Master these 15 essential terms of SEO + the new era of optimization strategies 🤯</p>
            </div>
            <div className="mt-4 text-purple-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* Choose Database Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsDbExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-blue-400">🗄️ How to Choose the Right Database</h2>
              <p className="text-gray-400">Struggling to pick the right database? Break down selection by data type and use case. Covers AWS, Azure, GCP, and more.</p>
            </div>
            <div className="mt-4 text-blue-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* SQL Commands PDF Card */}
          <a
            href="/SQL.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-red-400">📄 100 SQL Commands List PDF</h2>
              <p className="text-gray-400">A comprehensive list of 100 essential SQL commands for quick reference and study.</p>
            </div>
            <div className="mt-4 text-red-300 text-sm font-semibold flex items-center">
              Click to open PDF <span className="ml-1">↗</span>
            </div>
          </a>

          {/* Tech Stack 3D Icon Set Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsTechStackExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-yellow-400">🎨 Tech Stack 3D Icon Set</h2>
              <p className="text-gray-400">A free 3D icon set containing 50 drawn 3D logos of popular technologies in PNG format.</p>
            </div>
            <div className="mt-4 text-yellow-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* AI Toolkit Cheat Sheet Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsAiToolkitExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-cyan-400">🤖 Your Ultimate AI Toolkit</h2>
              <p className="text-gray-400">From presentations to coding, email to design—there's an AI tool for everything.</p>
            </div>
            <div className="mt-4 text-cyan-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* SEO in 2025 Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsSeo2025Expanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-green-400">📊 SEO in 2025</h2>
              <p className="text-gray-400">From traditional SEO to AI Optimization - here's everything you need to dominate search rankings.</p>
            </div>
            <div className="mt-4 text-green-300 text-sm font-semibold flex items-center">
              Click to read more <span className="ml-1">→</span>
            </div>
          </div>

          {/* Helpful Links Card */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsHelpfulLinksExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-pink-400">🔗 Helpful Links for Free Learning</h2>
              <p className="text-gray-400">A curated list of free resources to learn programming, design, and more.</p>
            </div>
            <div className="mt-4 text-pink-300 text-sm font-semibold flex items-center">
              Click to view links <span className="ml-1">→</span>
            </div>
          </div>

          {/* New card: Learn JS with Games */}
          <div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer flex flex-col justify-between"
            onClick={() => setIsJsGamesExpanded(true)}
          >
            <div>
              <h2 className="text-2xl font-bold mb-3 text-yellow-400">🎮 Learn JS by Playing Games</h2>
              <p className="text-gray-400">Master JavaScript through fun, interactive games — gamified learning that sticks.</p>
            </div>
            <div className="mt-4 text-yellow-300 text-sm font-semibold flex items-center">
              Click to explore <span className="ml-1">→</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modals - each one is independent and placed after the main content */}

      {/* WhatsApp Modal */}
      {isWhatsappExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsWhatsappExpanded(false)}
        >
          <div
            className="relative bg-indigo-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsWhatsappExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-teal-400">How WhatsApp Works</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                WhatsApp uses end-to-end encryption to ensure that only you and the person you're communicating with can read or listen to what is sent. This means nobody in between, not even WhatsApp, can read or listen to your messages.
                The system relies on the Signal Protocol, establishing a unique, secure connection between devices.
              </p>
              <div
                className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group"
                onClick={() => openPreview("https://i.postimg.cc/QCgcKqLz/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/QCgcKqLz/image.png"
                  alt="How WhatsApp Works Architecture Diagram"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SQL Injection Modal */}
      {isSqlExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsSqlExpanded(false)}
        >
          <div
            className="relative bg-red-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsSqlExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-red-400">🔐 SQL Injection Attack Types Explained</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                From basic tautology-based attacks to advanced blind SQLi techniques - know the different methods attackers use to exploit vulnerable databases. Understanding these attack vectors is the first step in building secure applications 💥💥
              </p>
              <div
                className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/Dz4zjdvJ/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/Dz4zjdvJ/image.png"
                  alt="SQL Injection Attack Types Explained"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delivery Modal */}
      {isDeliveryExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsDeliveryExpanded(false)}
        >
          <div
            className="relative bg-orange-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsDeliveryExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-orange-400">🗺️ The "Magic" of Real-time Delivery Tracking</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                Behind the scenes: GPS → Mobile Network → Servers → WebSocket → Your App. All in under 10 seconds. 🚴‍♂️💨
              </p>
              <div
                className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/HkzybtZH/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/HkzybtZH/image.png"
                  alt="Real-time Delivery Architecture Diagram"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SEO Modal */}
      {isSeoExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsSeoExpanded(false)}
        >
          <div
            className="relative bg-purple-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsSeoExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-purple-400">🔍 15 Essential Terms of SEO</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                Master these 15 essential terms of SEO + the new era of optimization strategies 🤯🤯
              </p>
              <div
                className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/pXpjK8NW/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/pXpjK8NW/image.png"
                  alt="15 Essential Terms of SEO Infographic"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Database Modal */}
      {isDbExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsDbExpanded(false)}
        >
          <div
            className="relative bg-blue-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsDbExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-400">🗄️ How to Choose the Right Database 💥</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                Struggling to pick the right database for your project? This chart has you covered! It breaks down database selection by data type (structured, semi-structured, unstructured) and use case - whether you need relational databases for transactions, NoSQL for flexibility, time-series for analytics, or graph databases for relationships. Covers AWS, Azure, Google Cloud, and cloud-agnostic options.
              </p>
              <div
                className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/J7khcQ64/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/J7khcQ64/image.png"
                  alt="How to Choose the Right Database Infographic"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tech Stack Modal */}
      {isTechStackExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsTechStackExpanded(false)}
        >
          <div
            className="relative bg-yellow-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsTechStackExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-400">🎨 Tech Stack 3D Icon Set</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                A free 3D icon set containing 50 drawn 3D logos of popular technologies in PNG format.
              </p>
              <div
                className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/vZrmHMTY/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/vZrmHMTY/image.png"
                  alt="Tech Stack 3D Icon Set Preview"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <a
                href="https://www.figma.com/community/file/1126064638619878601/tech-stack-3d-icon-set"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-10 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-full font-bold text-lg hover:from-yellow-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-orange-500/50 transform hover:-translate-y-1 duration-300"
              >
                Get the Icon Set on Figma
              </a>
            </div>
          </div>
        </div>
      )}

      {/* AI Toolkit Modal */}
      {isAiToolkitExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsAiToolkitExpanded(false)}
        >
          <div
            className="relative bg-cyan-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsAiToolkitExpanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-400">🤖 Your Ultimate AI Toolkit Cheat Sheet</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                From presentations to coding, email to design—there's an AI tool for everything.
              </p>
              <div
                className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/1tJZchy9/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/1tJZchy9/image.png"
                  alt="AI Toolkit Cheat Sheet"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SEO 2025 Modal */}
      {isSeo2025Expanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsSeo2025Expanded(false)}
        >
          <div
            className="relative bg-green-950/80 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsSeo2025Expanded(false)}
            >
              ✕
            </button>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-green-400">📊 SEO in 2025</h2>
            <div className="flex flex-col gap-8">
              <p className="text-lg text-gray-300 leading-relaxed">
                SEO in 2025 is evolving. From traditional SEO to AI Optimization - here's everything you need to dominate search rankings. Save this guide 📊
              </p>
              <div
                className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl cursor-pointer group bg-black/50 flex items-center justify-center"
                onClick={() => openPreview("https://i.postimg.cc/5tf4wm85/image.png")}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to view full diagram</span>
                </div>
                <img
                  src="https://i.postimg.cc/5tf4wm85/image.png"
                  alt="SEO in 2025 Infographic"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Helpful Links Modal */}
      {isHelpfulLinksExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsHelpfulLinksExpanded(false)}
        >
          <div
            className="relative bg-gradient-to-br from-pink-950/90 via-purple-950/90 to-indigo-950/90 border border-white/20 rounded-3xl p-6 md:p-10 max-w-6xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors z-10"
              onClick={() => setIsHelpfulLinksExpanded(false)}
            >
              ✕
            </button>

            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-center bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              🔗 Helpful Links for Free Learning
            </h2>
            <p className="text-center text-gray-300 mb-8 text-lg">
              Curated resources to boost your skills — all free, all awesome.
            </p>

            <div className="mb-8">
              <input
                type="text"
                placeholder="🔍 Filter resources..."
                className="w-full max-w-md mx-auto block bg-white/10 border border-white/20 rounded-full px-5 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                id="linkSearch"
                onChange={(e) => {
                  const searchTerm = e.target.value.toLowerCase();
                  document.querySelectorAll('.resource-card').forEach(card => {
                    const text = card.textContent?.toLowerCase() || '';
                    (card as HTMLElement).style.display = text.includes(searchTerm) ? 'block' : 'none';
                  });
                }}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { name: "Next.js", url: "https://nextjs.org/learn", emoji: "⚛️" },
                { name: "HTML", url: "https://html.com", emoji: "🌐" },
                { name: "CSS", url: "https://web.dev/learn/css", emoji: "🎨" },
                { name: "JavaScript", url: "https://javascript.info", emoji: "📜" },
                { name: "React", url: "https://reactplay.io", emoji: "⚛️" },
                { name: "Vue", url: "https://learnvue.co", emoji: "💚" },
                { name: "Angular", url: "https://angular.dev/tutorials", emoji: "🅰️" },
                { name: "Git", url: "https://git-scm.com/book", emoji: "🐙" },
                { name: "Web3", url: "https://learnweb3.io", emoji: "⛓️" },
                { name: "Python", url: "https://www.learnpython.org", emoji: "🐍" },
                { name: "SQL", url: "https://www.w3schools.com/sql", emoji: "🗄️" },
                { name: "Blockchain", url: "https://cryptozombies.io", emoji: "🧟" },
                { name: "AI Basics", url: "https://www.elementsofai.com", emoji: "🤖" },
                { name: "PHP", url: "https://phptherightway.com", emoji: "🐘" },
                { name: "API", url: "https://rapidapi.com/learn", emoji: "🔌" },
                { name: "Go", url: "https://www.learn-golang.org", emoji: "🐹" },
                { name: "Rust", url: "https://www.rust-lang.org/learn", emoji: "🦀" },
                { name: "Design Patterns", url: "https://refactoring.guru", emoji: "🏛️" },
                { name: "TypeScript", url: "https://www.typescriptlang.org/docs", emoji: "📘" },
                { name: "C++", url: "https://cplusplus.com/doc/tutorial", emoji: "➕➕" },
                { name: "Java", url: "https://docs.oracle.com/javase/tutorial", emoji: "☕" },
                { name: "C#", url: "https://dotnet.microsoft.com/learn/csharp", emoji: "🔷" },
                { name: "Swift", url: "https://swift.org/learn", emoji: "🍎" },
                { name: "Django", url: "https://www.djangoproject.com/start", emoji: "🎸" },
                { name: "Flask", url: "https://flask.palletsprojects.com/tutorial", emoji: "🌶️" },
                { name: "Docker", url: "https://www.docker.com/get-started", emoji: "🐳" },
                { name: "Kubernetes", url: "https://kubernetes.io/docs/tutorials", emoji: "☸️" },
                { name: "Linux", url: "https://linuxjourney.com", emoji: "🐧" },
                { name: "Cybersecurity", url: "https://tryhackme.com", emoji: "🛡️" },
                { name: "DevOps", url: "https://roadmap.sh/devops", emoji: "🚀" },
                { name: "Cloud (AWS)", url: "https://aws.amazon.com/training", emoji: "☁️" },
                { name: "Cloud (GCP)", url: "https://www.cloudskillsboost.google", emoji: "☁️" },
                { name: "Cloud (Azure)", url: "https://learn.microsoft.com/azure", emoji: "☁️" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-card group block bg-white/5 hover:bg-white/10 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/20 border border-white/10 hover:border-pink-400/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl group-hover:scale-110 transition-transform">{link.emoji}</span>
                    <span className="text-white font-medium group-hover:text-pink-300 transition-colors">
                      {link.name}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 text-center text-sm text-gray-400">
              {document.querySelectorAll('.resource-card').length} resources – click any to open in new tab
            </div>
          </div>
        </div>
      )}

      {/* Learn JS with Games Modal */}
      {isJsGamesExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 p-4 pt-24 pb-8 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsJsGamesExpanded(false)}
        >
          <div
            className="relative bg-gradient-to-br from-yellow-950/90 to-orange-950/90 border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl w-full shadow-2xl mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsJsGamesExpanded(false)}
            >
              ✕
            </button>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
              🎮 Learn JavaScript by Playing Games
            </h2>
            <div className="flex flex-col gap-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Turn your JavaScript learning into a fun adventure! Interactive games help you grasp concepts like loops, functions, DOM manipulation, and algorithms — all while having a blast.
              </p>
              <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                <p className="text-white font-semibold mb-2">🚀 Why gamified learning?</p>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  <li>Immediate feedback keeps you engaged</li>
                  <li>Learn by solving real coding challenges</li>
                  <li>Retain concepts longer through active practice</li>
                </ul>
              </div>
              <a
                href="https://www.instagram.com/p/DP3s8REjYOD/?igsh=MTRyeG5mYWw2YnBjdQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-bold text-lg hover:from-yellow-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-yellow-500/50 transform hover:-translate-y-1 duration-300 w-full md:w-auto"
              >
                <span>🎮 Explore JavaScript Games</span>
                <span>→</span>
              </a>
              <p className="text-sm text-gray-400 text-center">
                Opens Instagram post with a curated list of games
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image Preview Modal */}
      {/* Full Screen Image Preview Modal */}
{/* Full Screen Image Preview Modal */}
{isPreviewOpen && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 overflow-hidden"
    onClick={() => setIsPreviewOpen(false)}
    onMouseMove={handleMouseMove}
    onMouseUp={handleMouseUp}
    onMouseLeave={handleMouseUp}
  >
    {/* Zoom Controls - responsive bottom positioning */}
    <div
      className="absolute max-[426px]:bottom-4 bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 z-[120]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="text-white hover:text-green-400 p-2 rounded-full hover:bg-white/10 transition-colors"
        onClick={handleZoomOut}
        title="Zoom Out"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
      </button>
      <div className="text-white font-mono min-w-[3ch] text-center">
        {Math.round(zoomScale * 100)}%
      </div>
      <button
        className="text-white hover:text-green-400 p-2 rounded-full hover:bg-white/10 transition-colors"
        onClick={handleZoomIn}
        title="Zoom In"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
      </button>
      <div className="w-px h-6 bg-white/20 mx-2"></div>
      <button
        className="text-white hover:text-blue-400 p-2 rounded-full hover:bg-white/10 transition-colors"
        onClick={handleZoomReset}
        title="Reset Zoom"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
      </button>
    </div>

    {/* Close button - unchanged, stays at top-24 */}
    <button
      className="absolute top-24 right-6 text-white bg-white/10 hover:bg-red-500 hover:text-white rounded-full p-2 w-12 h-12 flex items-center justify-center transition-all z-[120] border border-white/20"
      onClick={(e) => {
        e.stopPropagation();
        setIsPreviewOpen(false);
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    {/* Image container - centered horizontally with top padding */}
    <div
      className={`w-full h-full flex justify-center items-start pt-20 ${zoomScale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-out'}`}
      onMouseDown={handleMouseDown}
      onClick={(e) => {
        if (e.target === e.currentTarget && !isDragging) {
          setIsPreviewOpen(false);
        }
      }}
    >
      <img
        src={previewImage}
        alt="Expanded Diagram"
        className="max-w-full max-h-full object-contain shadow-2xl select-none transition-transform duration-200 ease-out"
        draggable="false"
        style={{
          transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomScale})`,
          transition: isDragging ? 'none' : 'transform 0.2s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  </div>
)}
    </div>
  );
}
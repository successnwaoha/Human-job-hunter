"use client";

import { Mail, Video, Phone, Briefcase } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";

// 1. Dynamic Import for Globe
// const Globe = dynamic(() => import("react-globe.gl"), {
//   ssr: false,
//   loading: () => (
//     <div className="flex items-center justify-center h-[600px] w-full bg-transparent">
//       <span className="text-slate-400 font-medium">
//         Initializing Global Network...
//       </span>
//     </div>
//   ),
// });

type ActivityType = "email" | "interview" | "call" | "offer";

interface DataPoint {
  id: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: [string, string];
  userImg: string;
  type: ActivityType;
  label: string;
}

export function CheckEmails() {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeEl = useRef<any>(null);
  const [data, setData] = useState<DataPoint[]>([]);
  const [countries, setCountries] = useState({ features: [] });
  const [globeWidth, setGlobeWidth] = useState(1000);

  // Scroll Progress for the "Zoom" effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scale from 0.9 to 1.1 based on scroll
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  // 2. Fetch Vector Map Data (GeoJSON) for the "Clean Look"
  useEffect(() => {
    fetch("//unpkg.com/world-atlas/countries-110m.json")
      .then((res) => res.json())
      .then(setCountries);

    const handleResize = () => {
      if (containerRef.current) {
        setGlobeWidth(containerRef.current.clientWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 3. Auto-Rotate
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.6;
      globeEl.current.controls().enableZoom = false; // DISABLE INTERNAL ZOOM
      globeEl.current.pointOfView({ lat: 20, lng: 0, altitude: 2.0 });
    }
  }, []);

  // 4. Data Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const types: ActivityType[] = ["email", "interview", "call", "offer"];
      const selectedType = types[Math.floor(Math.random() * types.length)];

      const newPoint: DataPoint = {
        id: Date.now(),
        startLat: (Math.random() - 0.5) * 160,
        startLng: (Math.random() - 0.5) * 360,
        endLat: (Math.random() - 0.5) * 120, // Destination
        endLng: (Math.random() - 0.5) * 360,
        color:
          selectedType === "offer"
            ? ["#FACC15", "#22c55e"]
            : ["#94a3b8", "#3b82f6"],
        userImg: `https://i.pravatar.cc/150?u=${Date.now()}`,
        type: selectedType,
        label: selectedType === "offer" ? "Job Offer!" : "Interview",
      };

      setData((prev) => [...prev.slice(-6), newPoint]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="py-20 md:py-28 bg-white overflow-hidden relative"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 relative z-20 pointer-events-none">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-4">
            Get job interviews <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-yellow-500">
              every week
            </span>
          </h2>
        </div>

        {/* MOTION DIV FOR ZOOM EFFECT */}
        <motion.div
          style={{ scale, opacity }}
          className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center -mt-10 md:-mt-20 cursor-grab active:cursor-grabbing"
        >
          {/* <div
            className=" flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border shadow-sm 
                animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                pointer-events: none;
                white-space: nowrap;
        
                "
          >
            <img src="" className="w-6 h-6 rounded-full object-cover " />
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-slate-900 leading-tight">
                ${"d.label"}
              </span>
              <span className="text-xs text-slate-500">Just now</span>
            </div>
            <div className="w-3 h-3 rounded-full shadow-lg shadow-blue-500/20 bg-blue-500/20"></div>
          </div> */}
          {/* <div
            className="border w-1/2 aspect-square rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            dangerouslySetInnerHTML={{
              __html: `<div style="
                  display: flex; 
                  align-items: center; 
                  gap: 8px; 
                  background: rgba(255, 255, 255, 0.95); 
                  padding: 8px 12px; 
                  border-radius: 24px;
                  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05);
                  transform: translate(-50%, -100%);
                  animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                  pointer-events: none;
                  white-space: nowrap;
                ">
                  <img src="${"d.userImg"}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                  <div style="display: flex; flex-direction: column; text-align: left;">
                    <span style="font-size: 12px; font-weight: 700; color: #0f172a; line-height: 1.2;">${"d.label"}</span>
                    <span style="font-size: 10px; color: #64748b;">Just now</span>
                  </div>
                  <div style="
                    width: 8px; 
                    height: 8px; 
                    border-radius: 50%; 
                    background: ${"color"};
                    box-shadow: 0 0 0 2px rgba(255,255,255,1), 0 0 10px ${"color"};
                  "></div>
                </div>
            `,
            }}
          ></div> */}
          {/* <Globe
            ref={globeEl}
            width={globeWidth}
            height={700}
            backgroundColor="rgba(0,0,0,0)"
            // CLEAN VECTOR LOOK
            globeImageUrl={null} // No realistic texture
            polygonsData={(countries as any).features}
            polygonCapColor={() => "#f8fafc"} // Very light grey/white land
            polygonSideColor={() => "rgba(255,0,0)"}
            polygonStrokeColor={() => "#cbd5e1"} // Blueish-grey borders
            polygonAltitude={0.005}
            // polygonCapCurvatureResolution={}
            // polygonCapMaterial={}
            // polygonGeoJsonGeometry={}
            // polygonLabel={}
            // polygonSideMaterial={}
            // polygonsTransitionDuration={}
            // ATMOSPHERE
            atmosphereColor="#bfdbfe" // Light Blue
            atmosphereAltitude={0.1}
            // LINES (ARCS)
            arcsData={data}
            arcColor="color"
            arcDashLength={0.4}
            arcDashGap={2}
            arcDashAnimateTime={2000}
            arcStroke={1.5}
            // MARKERS (HTML)
            htmlElementsData={data}
            htmlLat="endLat" // FIX: Tell it to use endLat for position
            htmlLng="endLng" // FIX: Tell it to use endLng for position
            htmlElement={(d: any) => {
              const el = document.createElement("div");
              const color = d.type === "offer" ? "#22c55e" : "#3b82f6";
              el.innerHTML = `
                <div style="
                  display: flex; 
                  align-items: center; 
                  gap: 8px; 
                  background: rgba(255, 255, 255, 0.95); 
                  padding: 8px 12px; 
                  border-radius: 24px;
                  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05);
                  transform: translate(-50%, -100%);
                  animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                  pointer-events: none;
                  white-space: nowrap;
                ">
                  <img src="${d.userImg}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                  <div style="display: flex; flex-direction: column; text-align: left;">
                    <span style="font-size: 12px; font-weight: 700; color: #0f172a; line-height: 1.2;">${d.label}</span>
                    <span style="font-size: 10px; color: #64748b;">Just now</span>
                  </div>
                  <div style="
                    width: 8px; 
                    height: 8px; 
                    border-radius: 50%; 
                    background: ${color};
                    box-shadow: 0 0 0 2px rgba(255,255,255,1), 0 0 10px ${color};
                  "></div>
                </div>
              `;
              return el;
            }}
          /> */}

          {/* Gradient Overlay for blending */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 relative z-20 -mt-24">
          {[
            { label: "Interview Invites", color: "bg-blue-500", icon: Video },
            { label: "Job Offers", color: "bg-green-500", icon: Briefcase },
            { label: "Applications Sent", color: "bg-yellow-500", icon: Mail },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-sm"
            >
              <div
                className={`w-6 h-6 rounded-full ${item.color} flex items-center justify-center shadow-lg shadow-blue-500/20`}
              >
                <item.icon size={12} className="text-white" />
              </div>
              <span className="text-sm font-semibold text-slate-700">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    
    </section>
  );
}

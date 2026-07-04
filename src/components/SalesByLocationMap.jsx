import { useEffect, useRef } from "react";

const markers = [
  { name: "Canada", lat: 56.13, lng: -106.35, teal: true, left: true },
  { name: "Greenland", lat: 72.5, lng: -40.0, teal: true, left: false },
  { name: "Russia", lat: 61.52, lng: 105.32, teal: true, left: false },
  { name: "Palestine", lat: 31.95, lng: 35.23, teal: false, left: false },
];

const W = 660,
  H = 300;

export default function SalesMap() {
  const containerRef = useRef(null);

  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.onload = resolve;
        document.head.appendChild(s);
      });

    const init = async () => {
      await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js"
      );
      await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js"
      );

      const d3 = window.d3;
      const topojson = window.topojson;
      const container = containerRef.current;
      if (!container || container.querySelector("svg")) return;

      const tip = document.createElement("div");
      tip.style.cssText = `
        position:absolute;background:#1a2340;color:#fff;
        padding:4px 10px;border-radius:6px;font-size:11px;
        font-weight:700;font-family:Poppins,Inter,sans-serif;
        pointer-events:none;opacity:0;transition:opacity 0.15s;
        white-space:nowrap;z-index:99;
      `;
      container.appendChild(tip);

      const showTip = (e, name) => {
        const r = container.getBoundingClientRect();
        tip.textContent = name;
        tip.style.opacity = "1";
        tip.style.left = e.clientX - r.left + 30 + "px";
        tip.style.top = e.clientY - r.top - 32 + "px";
      };
      const moveTip = (e) => {
        const r = container.getBoundingClientRect();
        tip.style.left = e.clientX - r.left + 10 + "px";
        tip.style.top = e.clientY - r.top - 32 + "px";
      };
      const hideTip = () => {
        tip.style.opacity = "0";
      };

      const svg = d3
        .select(container)
        .append("svg")
        .attr("viewBox", `0 0 ${W} ${H}`)
        .attr("width", "100%")
        .style("display", "block");

      const proj = d3
        .geoNaturalEarth1()
        .scale(150)
        .translate([W / 2, H / 1]);
      const pathGen = d3.geoPath(proj);

      const world = await d3.json(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
      );

      svg
        .selectAll("path")
        .data(topojson.feature(world, world.objects.countries).features)
        .join("path")
        .attr("d", pathGen)
        .attr("fill", "#e8edf4")
        .attr("stroke", "#fff")
        .attr("stroke-width", 0.7)
        .style("cursor", "pointer")
        .on("mouseover", (e, d) => showTip(e, d.properties?.name || ""))
        .on("mousemove", moveTip)
        .on("mouseleave", hideTip);

      markers.forEach((m) => {
        const [x, y] = proj([m.lng, m.lat]);
        const dc = m.teal ? "#3ecf8e" : "#2c3e6b";
        const rc = m.teal ? "rgba(62,207,142,0.18)" : "rgba(44,62,107,0.18)";
        const g = svg.append("g").style("cursor", "pointer");

        g.append("circle")
          .attr("cx", x)
          .attr("cy", y)
          .attr("r", 14)
          .attr("fill", rc);
        g.append("circle")
          .attr("cx", x)
          .attr("cy", y)
          .attr("r", 6)
          .attr("fill", dc);
        g.append("text")
          .attr("x", m.left ? x - 16 : x + 16)
          .attr("y", y + 1)
          .attr("text-anchor", m.left ? "end" : "start")
          .attr("dominant-baseline", "middle")
          .attr("fill", "#1a2340")
          .attr("font-size", "12.5px")
          .attr("font-weight", "700")
          .attr("font-family", "Poppins, Inter, sans-serif")
          .text(m.name);

        g.on("mouseover", (e) => showTip(e, m.name))
          .on("mousemove", moveTip)
          .on("mouseleave", hideTip);
      });
    };

    init();

    return () => {
      const container = containerRef.current;
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        background: "#fff",
        borderRadius: "10px",
      }}
    />
  );
}

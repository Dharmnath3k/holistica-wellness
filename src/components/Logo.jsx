import React from "react";

export const Logo = ({ width = "220px", height = "auto", variant = "light" }) => {
  // Determine text colors based on variant
  // "light" is for white backgrounds (Header)
  // "dark" is for dark backgrounds (Footer)
  const isDarkBg = variant === "dark";
  const mainTextColor = isDarkBg ? "#FFFFFF" : "#1B4332"; // "HOLISTICA" color
  const subTextColor = isDarkBg ? "#52B788" : "#2D6A4F";  // "WELLNESS CENTER" color

  return (
    <div 
      className="d-flex align-items-center bg-transparent" 
      style={{ width, height, userSelect: "none" }}
    >
      <svg
        id="holistica-vector-logo"
        viewBox="0 0 320 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%" }}
      >
        {/* BACKGROUND YELLOW DROPLET / FLAME */}
        <path
          d="M160 20 C185 80 200 120 200 150 C200 172 182 190 160 190 C138 190 120 172 120 150 C120 120 135 80 160 20 Z"
          fill="#FFC300"
          opacity="0.95"
        />

        {/* GREEN LOTUS LEAVES GROUP */}
        {/* Left Outer Base Leaf */}
        <path
          d="M160 185 C110 180 60 150 50 110 C80 100 115 125 140 155 Z"
          fill="#1B4332"
        />
        {/* Right Outer Base Leaf */}
        <path
          d="M160 185 C210 180 260 150 270 110 C240 100 205 125 180 155 Z"
          fill="#1B4332"
        />

        {/* Left Outer Upper Leaf */}
        <path
          d="M160 185 C100 155 70 115 75 75 C105 80 130 110 148 145 Z"
          fill="#2D6A4F"
        />
        {/* Right Outer Upper Leaf */}
        <path
          d="M160 185 C220 155 250 115 245 75 C215 80 190 110 172 145 Z"
          fill="#2D6A4F"
        />

        {/* Left Inner Core Leaf */}
        <path
          d="M160 185 C125 150 105 105 110 60 C135 70 150 105 155 140 Z"
          fill="#40916C"
        />
        {/* Right Inner Core Leaf */}
        <path
          d="M160 185 C195 150 215 105 210 60 C185 70 170 105 165 140 Z"
          fill="#40916C"
        />

        {/* Central Small Sprouts (Upper Left & Right floating small leaves) */}
        <path
          d="M100 48 Q95 30 105 25 Q110 38 102 52 Z"
          fill="#52B788"
        />
        <path
          d="M220 48 Q225 30 215 25 Q210 38 218 52 Z"
          fill="#52B788"
        />

        {/* CENTRAL HUMAN SILHOUETTE (With elegant multiple arms / divine Kundalini symmetry) */}
        <g id="human-energy-silhouette">
          {/* Main Head / Brain Center */}
          <circle cx="160" cy="50" r="11" fill="#0b1a13" />

          {/* Spine / Torso Conduit Core */}
          <path
            d="M156 61 C154 90 152 120 155 160 C155 165 157 185 160 185 C163 185 165 165 165 160 C168 120 166 90 164 61 Z"
            fill="#0b1a13"
          />

          {/* Lower Extremities / Balanced Legs Anchor */}
          <path
            d="M156 120 Q145 150 138 185 Q145 185 150 180 Q155 160 160 128 Q165 160 170 180 Q175 185 182 185 Q175 150 164 120 Z"
            fill="#0b1a13"
          />

          {/* Upper Outstretched Balance Arms (Raised towards heaven/sky) */}
          <path
            d="M157 72 C146 72 131 60 121 42 Q125 38 129 45 C138 58 148 64 157 66 Z"
            fill="#0b1a13"
          />
          <path
            d="M163 72 C174 72 189 60 199 42 Q195 38 191 45 C182 58 172 64 163 66 Z"
            fill="#0b1a13"
          />

          {/* Lower Supportive Arms (Gently outstretched like lotus petals) */}
          <path
            d="M158 84 Q140 92 125 105 Q129 110 134 105 Q148 94 158 88 Z"
            fill="#0b1a13"
          />
          <path
            d="M162 84 Q180 92 195 105 Q191 110 186 105 Q172 94 162 88 Z"
            fill="#0b1a13"
          />
        </g>

        {/* TYPOGRAPHY SEGMENT */}
        {/* Brand Name "HOLISTICA" in dynamic serif style */}
        <text
          x="160"
          y="235"
          textAnchor="middle"
          fill={mainTextColor}
          style={{
            fontFamily: "Playfair Display, Georgia, serif",
            fontWeight: "900",
            fontSize: "30.5px",
            letterSpacing: "0.19em"
          }}
        >
          HOLISTICA
        </text>

        {/* Subtitle "WELLNESS CENTER" in clean tracked sans-serif */}
        <text
          x="160"
          y="266"
          textAnchor="middle"
          fill={subTextColor}
          style={{
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
            fontWeight: "700",
            fontSize: "11.5px",
            letterSpacing: "0.41em"
          }}
        >
          WELLNESS CENTER
        </text>
      </svg>
    </div>
  );
};

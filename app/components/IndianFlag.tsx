'use client';

interface IndianFlagProps {
  width?: number;
  height?: number;
  className?: string;
}

const IndianFlag: React.FC<IndianFlagProps> = ({ 
  width = 30, 
  height = 20, 
  className = "" 
}) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 600 400" 
      width={width} 
      height={height}
      className={`inline-block ${className}`}
    >
      {/* Flag background */}
      <rect width="600" height="400" fill="#ffffff" stroke="#cccccc" strokeWidth="2"/>
      
      {/* Saffron stripe (top) */}
      <rect x="0" y="0" width="600" height="133.33" fill="#FF9933"/>
      
      {/* White stripe (middle) */}
      <rect x="0" y="133.33" width="600" height="133.34" fill="#FFFFFF"/>
      
      {/* Green stripe (bottom) */}
      <rect x="0" y="266.67" width="600" height="133.33" fill="#138808"/>
      
      {/* Chakra (wheel) in the center */}
      <g transform="translate(300, 200)">
        {/* Outer circle of the chakra */}
        <circle cx="0" cy="0" r="50" fill="none" stroke="#000080" strokeWidth="2"/>
        
        {/* Inner circle */}
        <circle cx="0" cy="0" r="6" fill="#000080"/>
        
        {/* 24 spokes of the chakra */}
        <g stroke="#000080" strokeWidth="1.5">
          {/* Spokes at every 15 degrees (24 spokes total) */}
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(0)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(15)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(30)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(45)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(60)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(75)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(90)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(105)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(120)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(135)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(150)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(165)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(180)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(195)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(210)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(225)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(240)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(255)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(270)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(285)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(300)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(315)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(330)"/>
          <line x1="0" y1="-44" x2="0" y2="-6" transform="rotate(345)"/>
        </g>
      </g>
    </svg>
  );
};

export default IndianFlag;

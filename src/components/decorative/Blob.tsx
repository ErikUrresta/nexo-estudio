interface BlobProps {
  color?: string;
  size?: number;
  className?: string;
}

export default function Blob({ color = '#B8A5D5', size = 300, className = '' }: BlobProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M45.3,-59.1C58.3,-51.6,68.2,-37.5,73.2,-21.6C78.2,-5.7,78.3,12.1,71.5,26.6C64.7,41.1,51,52.4,36.1,60.1C21.2,67.8,5.1,71.9,-11.3,70.8C-27.7,69.7,-44.4,63.4,-55.8,52C-67.2,40.6,-73.3,24.1,-74.8,7.2C-76.3,-9.7,-73.2,-27,-63.5,-38.8C-53.8,-50.6,-37.5,-56.9,-22.5,-63.1C-7.5,-69.3,6.2,-75.4,19.4,-73.1C32.6,-70.8,45.3,-60.1,45.3,-59.1Z"
        transform="translate(100 100)"
        fill={color}
        fillOpacity={0.3}
      />
    </svg>
  );
}

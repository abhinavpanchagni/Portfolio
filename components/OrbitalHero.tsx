import Image from "next/image";

export function OrbitalHero() {
  return (
    <div className="portrait-orbit">
      <Image src="/art/abhinav.webp" alt="Abhinav Panchagnula" width={640} height={640} preload unoptimized />
    </div>
  );
}

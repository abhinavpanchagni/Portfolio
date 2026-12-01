import Link from "next/link";
import { profile } from "@/data/portfolio";

export function Brand() {
  return (
    <Link className="brand" href="/#top" aria-label={profile.name + ", home"}>
      <svg
        viewBox="0 0 42 38"
        width="38"
        height="36"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M2 31 15.4 6h5.4l4.9 25h-6.3l-1-5.8H11l3-5.5h3.5l-1-6.4L8.1 31Z"
          fill="currentColor"
        />
        <path
          d="M24 6h9c6 0 8.7 3.7 7 9-1.6 5.1-5.1 7.7-11 7.7h-1.5l-1.2-5.5h3.3c2.7 0 4.2-1 4.8-3 .6-1.9-.2-2.9-2.7-2.9h-6.6Z"
          fill="currentColor"
        />
      </svg>
      <span>{profile.name}</span>
    </Link>
  );
}

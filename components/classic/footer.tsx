import { profile } from "@/content/profile";

const Footer = () => {
  return (
    <footer className="px-4 pb-24 text-center text-gray-600 dark:text-gray-400">
      <small className="mb-2 block text-xs">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </small>
      <p className="text-xs">
        <span className="font-semibold">About this website:</span> built with React & Next.js
        (static pages), TypeScript, Tailwind CSS, Framer Motion, and Vercel hosting.
      </p>
    </footer>
  );
};

export default Footer;

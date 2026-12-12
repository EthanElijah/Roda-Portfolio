function Footer() {
  return (
    <footer className="bg-[#0b1220] py-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="text-gray-400">
          © {new Date().getFullYear()} Aprilrey Roda. All Rights Reserved.
        </p>

        <p className="text-sm text-gray-500 mt-2">
          Built with React & Tailwind CSS
        </p>

      </div>
    </footer>
  );
}

export default Footer;
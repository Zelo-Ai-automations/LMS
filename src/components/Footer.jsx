import { Link } from 'react-router-dom';

export default function Footer({ data }) {
  return (
    <footer className="bg-[#121217] text-white">
      {/* Top Partner Strip */}
      <div className="border-b border-[#25252F]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[13px] font-medium text-[#E4E4EE]">
            {data.businessPromptPrefix}
            <Link to="/courses" className="text-[#8E78FF] font-semibold hover:underline">
              {data.businessPromptHighlight}
            </Link>
            {data.businessPromptSuffix}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-[#9A9AA8] font-serif text-[14px] font-semibold">
            {data.companies.map((company) => (
              <span key={company}>{company}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Links Grid */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-11">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {data.columns.map((column) => (
            <div key={column.heading}>
              <h3 className="text-[12.5px] font-bold text-white mb-3.5">
                {column.heading}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[12px] text-[#9A9AA8] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#25252F]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#5B3DF5] text-white font-bold text-xs flex items-center justify-center">
                L
              </span>
              <span className="text-[15px] font-bold tracking-tight text-white">learnova</span>
            </Link>
            <span className="text-[11.5px] text-[#7C7C8C]">{data.copyright}</span>
          </div>

          <div className="flex items-center gap-5">
            {data.bottomLinks.map((label) => (
              <button
                key={label}
                type="button"
                className="text-[11.5px] text-[#9A9AA8] underline hover:text-white transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

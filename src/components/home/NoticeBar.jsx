import { LuMegaphone } from 'react-icons/lu';
import Marquee from '../ui/Marquee';
import { noticeMessages } from '../../data/site';

/** Scrolling announcement ticker ("網站上線囉"). */
export default function NoticeBar() {
  return (
    <div
      role="status"
      className="flex items-center overflow-hidden rounded-full border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-brand-50"
    >
      <span className="z-10 flex shrink-0 items-center gap-2 bg-brand-700 py-2 pl-4 pr-4 text-xs font-medium text-white">
        <LuMegaphone aria-hidden="true" className="h-4 w-4 text-accent-400" />
      </span>
      <Marquee items={noticeMessages} className="flex-1 py-2" />
    </div>
  );
}

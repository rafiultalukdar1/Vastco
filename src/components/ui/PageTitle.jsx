import { Link } from 'react-router-dom';
import { routes } from '../../data/site';

/**
 * Page heading in the original "首頁｜Current" format.
 * The text content is identical to the source; "首頁" is simply a link home.
 */
export default function PageTitle({ current }) {
  return (
    <h1 className="text-lg font-semibold text-stone-700">
      <Link
        to={routes.home}
        className="rounded text-brand-700 underline-offset-4 transition-colors duration-200 hover:text-accent-600 hover:underline"
      >
        首頁
      </Link>
      <span className="mx-1 text-stone-400">｜</span>
      <span>{current}</span>
    </h1>
  );
}

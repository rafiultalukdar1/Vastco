import CategorySlider from '../components/sliders/CategorySlider';
import BannerSlider from '../components/sliders/BannerSlider';
import QuickNavSidebar from '../components/home/QuickNavSidebar';
import HistorySidebar from '../components/home/HistorySidebar';
import NoticeBar from '../components/home/NoticeBar';
import TodayRecommended from '../components/home/TodayRecommended';
import MaterialSection from '../components/home/MaterialSection';
import PlateSection from '../components/home/PlateSection';
import Divider from '../components/ui/Divider';
import { homeSections, platesInspiration, platesStory } from '../data/products';

export default function Home() {
  return (
    <>
      <CategorySlider />
      <BannerSlider />

      <div className="mx-auto flex w-[90%] max-w-[1720px] items-start justify-center gap-6 xl:gap-9">
        <QuickNavSidebar />

        {/* min-w-0 lets the Swiper sliders shrink inside the flex row instead of overflowing it */}
        <div className="min-w-0 max-w-[1382px] flex-1 py-5">
          <NoticeBar />
          <TodayRecommended />

          {homeSections.map(({ id, title, subLinks }) => (
            <div key={id}>
              <Divider />
              <MaterialSection title={title} subLinks={subLinks} />
            </div>
          ))}

          <Divider />
            <PlateSection title={platesInspiration.title} images={platesInspiration.images} />
          <Divider />
          <PlateSection title={platesStory.title} images={platesStory.images} />
        </div>
        <HistorySidebar />
      </div>
    </>
  );
}
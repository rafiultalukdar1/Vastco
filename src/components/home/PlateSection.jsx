import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import PlateSlider from '../sliders/PlateSlider';

/** Titled image slider ("靈感調色板", "色彩故事｜色彩"). */
export default function PlateSection({ title, images }) {
  return (
    <section aria-label={title} className="flex flex-col gap-5 py-5">
      <Reveal>
        <SectionHeading as="h2">{title}</SectionHeading>
      </Reveal>
      <Reveal delay={100}>
        <PlateSlider images={images} label={title} />
      </Reveal>
    </section>
  );
}

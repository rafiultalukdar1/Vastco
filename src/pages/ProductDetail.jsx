import PageTitle from '../components/ui/PageTitle';
import Reveal from '../components/ui/Reveal';
import Accordion from '../components/ui/Accordion';
import ProductGallery from '../components/product/ProductGallery';
import { productDetail } from '../data/products';

export default function ProductDetail() {
  const { name, description, gallery, accordion, introTitle, introImage } = productDetail;

  return (
    <div className="mx-auto w-[90%] max-w-[1400px] py-10 lg:w-[75%]">
      <Reveal>
        <PageTitle current="商品瀏覽" />
      </Reveal>

      <div className="flex flex-col gap-8 pt-5 lg:flex-row lg:gap-10">
        <Reveal direction="right" className="lg:w-[46%] lg:shrink-0">
          <div className="lg:sticky lg:top-28">
            <ProductGallery images={gallery} />
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <Reveal delay={100}>
            <h2 className="mb-5 text-2xl font-normal text-stone-900 sm:text-[1.65rem]">{name}</h2>
            <p className="break-words text-sm leading-7 text-stone-500">{description}</p>
          </Reveal>

          <Reveal delay={180}>
            <Accordion items={accordion} />
          </Reveal>
        </div>
      </div>

      <Reveal className="mx-auto flex w-full max-w-[1140px] flex-col gap-5 pt-14">
        <h2 className="flex items-center gap-3 text-lg font-semibold text-stone-800">
          <span aria-hidden="true" className="h-5 w-1.5 rounded-full bg-gradient-to-b from-accent-400 to-accent-600" />
          {introTitle}
        </h2>
        <div className="overflow-hidden rounded-3xl bg-stone-100 shadow-soft">
          <img src={introImage} alt="" loading="lazy" className="w-full" />
        </div>
      </Reveal>
    </div>
  );
}

import type { FC } from "react";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useNavigate } from "react-router";

interface ImageClipBoxProps {
  src: string;
  clipClass: string;
  width: number;
  height: number;
}

const ImageClipBox: FC<ImageClipBoxProps> = ({
  src,
  clipClass,
  width,
  height,
}) => (
  <div className={clipClass}>
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  </div>
);

const Meet: FC = () => {
  const navigate = useNavigate();

  const handleContactClick = (): void => {
    navigate("/contact");
  };

  return (
    <div
      id="contact"
      className="w-screen h-screen bg-black flex items-center justify-center"
    >
      <div className="relative w-full max-w-7xl px-4 sm:px-10 py-16 sm:py-24 text-blue-50 sm:overflow-hidden">
        {/* Left decoration (replace 600 / 800 with actual file dimensions) */}
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-1.webp"
            clipClass="contact-clip-path-1"
            width={600}
            height={800}
          />
          <ImageClipBox
            src="/img/contact-3.webp"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
            width={600}
            height={800}
          />
        </div>

        {/* Right decoration (replace 600 / 800 with actual file dimensions) */}
        <div className="absolute -top-20 left-10 w-40 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/contact-lady.webp"
            clipClass="absolute md:scale-125"
            width={600}
            height={800}
          />
          <ImageClipBox
            src="/img/contact-lady.webp"
            clipClass="sword-man-clip-path md:scale-125"
            width={600}
            height={800}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <AnimatedTitle
            title="let's <b>wr</b>it<b>e</b> to <br /> our <b>T</b>e<b>am "
            containerClass="special-font font-zentry font-black 
            leading-snug sm:leading-tight md:leading-[.9] 
            text-3xl sm:text-4xl md:text-6xl lg:text-[6.2rem] 
            w-full break-words"
          />

          <Button
            id="contact-button"
            title="Contact us"
            leftIcon={<TiLocationArrow />}
            containerClass="!bg-yellow-300 flex-center gap-1 m-10 text-black cursor-pointer"
            onClick={handleContactClick}
          />

          <div className="mt-5 space-y-2">
            <p className="font-normal text-white">Email: kaultantra@gmail.com</p>
            <p className="font-normal text-white">Tel: +91-9934418459</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meet;

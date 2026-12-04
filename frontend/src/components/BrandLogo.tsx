interface BrandLogoProps {
  variant?: "header" | "footer";
  src?: string;
  className?: string;
}

/*
  The logo PNG has a lot of empty space above and below the artwork.
  The outer box crops that space; the image width controls the visible size.
  To resize the logo everywhere, change the numbers in SIZES below.
*/
const SIZES = {
  header: {
    box: "h-[40px] w-[128px] md:h-[46px] md:w-[150px]",
    img: "w-[146px] md:w-[172px]",
  },
  footer: {
    box: "h-[54px] w-[180px]",
    img: "w-[206px]",
  },
};

export const BrandLogo = ({
  variant = "header",
  src = "/images/aincuru-logo.png",
  className = "",
}: BrandLogoProps) => {
  const s = SIZES[variant];
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden ${s.box} ${className}`}
    >
      <img
        src={src}
        alt="AINCURU — Context Creates Intelligence"
        draggable={false}
        className={`${s.img} h-auto max-w-none object-contain`}
      />
    </span>
  );
};
import Image from "next/image";

export const Footer = () => {
  return (
    <div>
      <div className="bottom-cat">
        <Image
          src="/images/Cats.png"
          alt="Cats"
          width={396}
          height={574}
          sizes="(max-width: 490px) 100vw, 396px"
        />
      </div>

      <footer className="footer">
        <div className="footer-left">
          Design by{" "}
          <a href="https://t.me/Oki_6" target="_blank" className="oki-link">
            Oki
          </a>
        </div>
        <div className="footer-right">©2026</div>
      </footer>
    </div>
  );
};

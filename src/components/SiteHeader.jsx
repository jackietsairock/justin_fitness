import { defaultLanguage, languages, localizedPath, translate } from "../data/i18n.js";
import React, { useState } from "react";

const navigation = [
  { label: "首頁", href: "/#hero" },
  { label: "最新消息", href: "/#news" },
  { label: "訓練服務", href: "/#programs" },
  { label: "相片圖集", href: "/#gallery" },
  { label: "健身知識", href: "/articles/" },
  { label: "評論推薦", href: "/#reviews" },
  { label: "聯絡方式", href: "/#contact" },
];

const SiteHeader = ({ locale = defaultLanguage, pagePath = "/" }) => {
  const t = (text) => translate(text, locale);
  const currentLanguage = languages.find((language) => language.code === locale) ?? languages[0];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-midnight/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href={localizedPath("/#hero", locale)} className="flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/30 font-display text-xl text-primary-200">
            <img src="/favicon.svg" alt="Logo" className="w-full h-full" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold">
              Justin Fitness
            </span>
            <span className="block text-xs text-gray-400">
              Personal Training Studio
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-4 whitespace-nowrap text-sm font-medium text-gray-300 xl:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={localizedPath(item.href, locale)}
              className="transition hover:text-primary-200"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <details className="group relative">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full border border-white/10 px-3 text-sm text-white hover:border-primary-400 focus-visible:outline focus-visible:outline-primary-300 [&::-webkit-details-marker]:hidden" aria-label={t("選擇語言")}>
              <span lang={currentLanguage.code}>{currentLanguage.short}</span>
              <span aria-hidden="true">▾</span>
            </summary>
            <ul className="absolute right-0 top-full mt-2 w-36 space-y-1 rounded-xl border border-white/15 bg-midnight p-2 shadow-xl">
              {languages.map((language) => (
                <li key={language.code}>
                  <a href={localizedPath(pagePath, language.code)} lang={language.code} hrefLang={language.code}
                    aria-current={locale === language.code ? "page" : undefined}
                    className="block rounded-md px-3 py-2 text-sm text-white hover:bg-white/10 aria-[current=page]:bg-white/10">
                    {language.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <div className="hidden xl:block">
          <a
            href={localizedPath("/#contact", locale)}
            className="rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-400"
          >
            {t("預約體驗")}
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-200 transition hover:border-primary-400 hover:text-primary-200 xl:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label={t("切換網站導覽")}
        >
          <span className="sr-only">{t("切換網站導覽")}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                isMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
              }
            />
          </svg>
        </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-white/5 bg-midnight/95 px-6 pb-6 pt-4 xl:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-gray-200">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={localizedPath(item.href, locale)}
                className="rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-primary-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.label)}
              </a>
            ))}
          </div>
          <a
            href={localizedPath("/#contact", locale)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-400"
            onClick={() => setIsMenuOpen(false)}
          >
            {t("預約體驗")}
          </a>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;

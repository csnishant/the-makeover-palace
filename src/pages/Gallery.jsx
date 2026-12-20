import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Play,
  Images,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeading } from "../components/common/SectionHeading";
import { AppointmentCTA } from "../components/common/AppointmentCTA";
import { GALLERY_ITEMS } from "../data/gallery";
import { BUSINESS_INFO } from "../data/business";

const IG_FEED_URL = import.meta.env.VITE_IG_FEED_URL;
const INITIAL_VISIBLE_COUNT = 2;

function resolveMediaImage(media) {
  if (!media) return null;
  if (typeof media === "string") return media;

  const mediaType = media.media_type || media.mediaType || "IMAGE";
  if (mediaType === "VIDEO") {
    return media.thumbnail_url || media.thumbnailUrl || media.media_url || null;
  }
  return (
    media.media_url ||
    media.mediaUrl ||
    media.image ||
    media.thumbnail_url ||
    media.thumbnailUrl ||
    null
  );
}

function normalizeInstagramPosts(rawData) {
  const list = Array.isArray(rawData)
    ? rawData
    : rawData?.posts || rawData?.data || [];

  return list
    .map((post, idx) => {
      const mediaType = post.media_type || post.mediaType || "IMAGE";
      const rawChildren = post.children?.data || post.children || [];

      const carouselImages = Array.isArray(rawChildren)
        ? rawChildren.map(resolveMediaImage).filter(Boolean)
        : [];

      const extraImages = Array.isArray(post.images)
        ? post.images.map(resolveMediaImage).filter(Boolean)
        : [];

      const primaryImage = resolveMediaImage(post);

      const images = Array.from(
        new Set(
          carouselImages.length > 0
            ? carouselImages
            : extraImages.length > 0
              ? extraImages
              : primaryImage
                ? [primaryImage]
                : [],
        ),
      );

      const permalink = post.permalink || post.url || "";
      if (images.length === 0 && !permalink) return null;

      return {
        id: post.id || `ig-${idx}`,
        title:
          post.title ||
          (post.caption
            ? post.caption.split("\n")[0].slice(0, 52)
            : "Bridal Look"),
        caption: post.caption || "",
        images,
        permalink,
        mediaType,
        aspect: post.aspect || "portrait",
      };
    })
    .filter(Boolean);
}

function normalizeFallbackItems(items) {
  return items
    .map((item, idx) => {
      const images = Array.isArray(item.images)
        ? item.images.filter(Boolean)
        : item.image
          ? [item.image]
          : [];

      const permalink = item.permalink || "";
      if (images.length === 0 && !permalink) return null;

      return {
        id: item.id || `fallback-${idx}`,
        title: item.title || "Bridal Look",
        caption: item.caption || "",
        images,
        permalink,
        mediaType: item.mediaType || "IMAGE",
        aspect: item.aspect || "portrait",
      };
    })
    .filter(Boolean);
}

function CardLoadingOverlay({ label = "Loading Instagram Post..." }) {
  return (
    <div className="flex min-h-[380px] w-full flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-[#1A1612] via-[#221B14] to-[#12100D] px-4 py-12">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#C99A4A]/30 border-t-[#E7C47D]" />
      <span className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#E7C47D]">
        {label}
      </span>
    </div>
  );
}

function InstagramEmbedBox({ permalink, isReady, onReady }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || isReady) return undefined;

    let done = false;
    let resizeObserver;

    const finish = () => {
      if (done) return;
      done = true;
      onReady?.();
    };

    const attachIframeWatchers = () => {
      const iframe = el.querySelector("iframe");
      if (!iframe) return false;

      const handleIframeReady = () => {
        if (iframe.getBoundingClientRect().height > 120) {
          finish();
        }
      };

      iframe.addEventListener("load", handleIframeReady);

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => handleIframeReady());
        resizeObserver.observe(iframe);
      }

      handleIframeReady();
      return true;
    };

    if (!attachIframeWatchers()) {
      const domObserver = new MutationObserver(() => {
        if (attachIframeWatchers()) {
          domObserver.disconnect();
        }
      });
      domObserver.observe(el, { childList: true, subtree: true });

      const fallbackTimer = setTimeout(finish, 9000);
      return () => {
        domObserver.disconnect();
        resizeObserver?.disconnect();
        clearTimeout(fallbackTimer);
      };
    }

    const fallbackTimer = setTimeout(finish, 9000);
    return () => {
      resizeObserver?.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [permalink, isReady, onReady]);

  return (
    <div
      ref={wrapperRef}
      className="relative min-h-[380px] overflow-hidden rounded-xl bg-[#12100D]">
      {!isReady && (
        <div className="absolute inset-0 z-10">
          <CardLoadingOverlay label="Loading Instagram Post..." />
        </div>
      )}

      <div
        className={`overflow-hidden rounded-xl bg-white p-1 transition-opacity duration-500 ${
          isReady ? "opacity-100" : "h-[380px] opacity-0"
        }`}>
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={permalink}
          data-instgrm-version="14"
          style={{
            width: "100%",
            minWidth: "100%",
            margin: 0,
            border: 0,
          }}
        />
      </div>
    </div>
  );
}

export function Gallery() {
  const fallbackItems = useMemo(
    () => normalizeFallbackItems(GALLERY_ITEMS),
    [],
  );
  const [items, setItems] = useState(fallbackItems);
  const [loading, setLoading] = useState(Boolean(IG_FEED_URL));
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [loadedIds, setLoadedIds] = useState({});
  const [embedReadyIds, setEmbedReadyIds] = useState({});
  const [failedIds, setFailedIds] = useState({});
  const [activeIndex, setActiveIndex] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount],
  );
  const hasMore = visibleCount < items.length;
  const remainingCount = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    if (!IG_FEED_URL) return undefined;

    const controller = new AbortController();

    async function loadInstagramFeed() {
      try {
        setLoading(true);
        const res = await fetch(IG_FEED_URL, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch Instagram feed");
        const data = await res.json();
        const normalized = normalizeInstagramPosts(data);
        if (normalized.length > 0) {
          setItems(normalized);
          setLoadedIds({});
          setEmbedReadyIds({});
          setFailedIds({});
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setItems(fallbackItems);
        }
      } finally {
        setLoading(false);
      }
    }

    loadInstagramFeed();
    return () => controller.abort();
  }, [fallbackItems]);

  const hasEmbedFallback = useMemo(
    () => visibleItems.some((item) => failedIds[item.id] && item.permalink),
    [visibleItems, failedIds],
  );

  useEffect(() => {
    if (!hasEmbedFallback) return undefined;

    const processEmbeds = () => {
      if (window.instgrm?.Embeds) {
        window.instgrm.Embeds.process();
      }
    };

    const existing = document.querySelector(
      'script[src="https://www.instagram.com/embed.js"]',
    );

    if (existing) {
      const timer = setTimeout(processEmbeds, 50);
      return () => clearTimeout(timer);
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
    return undefined;
  }, [hasEmbedFallback, failedIds, visibleCount, activeIndex]);

  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  const activeImages = activeItem ? activeItem.images : [];
  const currentImage = activeImages[slideIndex] || activeImages[0] || "";
  const activeFailed = activeItem ? Boolean(failedIds[activeItem.id]) : false;

  const openLightbox = (idx) => {
    const target = items[idx];
    setActiveIndex(idx);
    setSlideIndex(0);
    setLightboxLoaded(
      Boolean(target && loadedIds[target.id] && !failedIds[target.id]),
    );
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    setSlideIndex(0);
    setLightboxLoaded(false);
  };

  const goToNextPost = useCallback(() => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
    setSlideIndex(0);
    setLightboxLoaded(false);
  }, [items.length]);

  const goToPrevPost = useCallback(() => {
    if (items.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + items.length) % items.length,
    );
    setSlideIndex(0);
    setLightboxLoaded(false);
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        if (activeImages.length > 1 && slideIndex < activeImages.length - 1) {
          setLightboxLoaded(false);
          setSlideIndex((prev) => prev + 1);
        } else {
          goToNextPost();
        }
      } else if (event.key === "ArrowLeft") {
        if (activeImages.length > 1 && slideIndex > 0) {
          setLightboxLoaded(false);
          setSlideIndex((prev) => prev - 1);
        } else {
          goToPrevPost();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeIndex,
    activeImages.length,
    slideIndex,
    goToNextPost,
    goToPrevPost,
  ]);

  const markImageLoaded = useCallback((id) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const markEmbedReady = useCallback(
    (id) => {
      setEmbedReadyIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
      markImageLoaded(id);
    },
    [markImageLoaded],
  );

  const markImageFailed = useCallback((id) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  return (
    <PageLayout
      title={`Bridal Gallery | ${BUSINESS_INFO.name}`}
      description="Explore bridal makeup looks, hair styling, and multi-photo transformations fetched from Instagram at The Makeover Palace.">
      {/* Header */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,154,74,0.12)_0%,transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bridal Portfolio"
            title="Bridal Makeup Gallery"
            subtitle="Live bridal posts and carousel photos synced from our Instagram feed."
          />
        </div>
      </section>

      {/* Responsive Grid: 1 col on mobile, 2 cols on sm+ */}
      <section className="bg-[#080706] py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {Array.from({ length: INITIAL_VISIBLE_COUNT }).map((_, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#C99A4A]/25 bg-[#12100D]">
                  <CardLoadingOverlay label="Fetching Instagram Feed..." />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {visibleItems.map((item, idx) => {
                  const hasMultiple = item.images.length > 1;
                  const isLoaded = Boolean(loadedIds[item.id]);
                  const isEmbedReady = Boolean(embedReadyIds[item.id]);
                  const isFailed = Boolean(failedIds[item.id]);
                  const showEmbed =
                    (isFailed || item.images.length === 0) && item.permalink;

                  return (
                    <figure
                      key={item.id}
                      className="card-luxury group relative overflow-hidden rounded-2xl border border-[#C99A4A]/25 bg-[#12100D]">
                      {showEmbed ? (
                        <div className="p-2">
                          <InstagramEmbedBox
                            permalink={item.permalink}
                            isReady={isEmbedReady}
                            onReady={() => markEmbedReady(item.id)}
                          />
                          <div className="mt-2 flex items-center justify-between px-2 pb-1">
                            <h3 className="font-serif text-base font-semibold text-[#F7F3EB]">
                              {item.title}
                            </h3>
                            <a
                              href={item.permalink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#E7C47D] hover:underline">
                              Instagram
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openLightbox(idx)}
                          className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C47D]"
                          aria-label={`Preview ${item.title}`}>
                          <div className="relative aspect-[3/4] overflow-hidden bg-[#12100D]">
                            {!isLoaded && (
                              <div className="absolute inset-0 z-10">
                                <CardLoadingOverlay label="Loading Look..." />
                              </div>
                            )}

                            <img
                              src={item.images[0]}
                              alt={item.title}
                              loading="lazy"
                              onLoad={() => markImageLoaded(item.id)}
                              onError={() => markImageFailed(item.id)}
                              className={`h-full w-full object-cover object-top transition-all duration-700 group-hover:scale-105 ${
                                isLoaded ? "opacity-100" : "opacity-0"
                              }`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/90 via-[#080706]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                            <div className="absolute left-4 top-4 flex items-center gap-2">
                              {item.mediaType === "VIDEO" && (
                                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7C47D]/60 bg-[#080706]/80 text-[#E7C47D]">
                                  <Play className="h-3.5 w-3.5 fill-current" />
                                </span>
                              )}
                              {hasMultiple && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C47D]/60 bg-[#080706]/85 px-2.5 py-1 text-[10px] font-semibold text-[#E7C47D] backdrop-blur-sm">
                                  <Images className="h-3 w-3" />
                                  {item.images.length}
                                </span>
                              )}
                            </div>

                            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#080706]/75 text-[#E7C47D] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                              <Expand className="h-4 w-4" />
                            </span>

                            <figcaption className="absolute inset-x-5 bottom-4">
                              <h3 className="font-serif text-xl font-semibold text-[#F7F3EB]">
                                {item.title}
                              </h3>
                              {item.caption && (
                                <p className="mt-1 line-clamp-2 text-xs text-[#B5AA98]">
                                  {item.caption}
                                </p>
                              )}
                            </figcaption>
                          </div>
                        </button>
                      )}
                    </figure>
                  );
                })}
              </div>

              {/* View More / Show Less Controls */}
              {items.length > INITIAL_VISIBLE_COUNT && (
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  {hasMore ? (
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + INITIAL_VISIBLE_COUNT, items.length),
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#080706] shadow-[0_8px_24px_-8px_rgba(201,154,74,0.55)] transition hover:opacity-95 cursor-pointer">
                      <ChevronDown className="h-4 w-4" />
                      View More ({remainingCount} left)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C99A4A]/50 bg-[#12100D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E7C47D] transition hover:border-[#E7C47D] cursor-pointer">
                      <ChevronUp className="h-4 w-4" />
                      Show Less
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox Preview Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080706]/95 p-3 sm:p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}>
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C99A4A]/45 bg-[#12100D] shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] hover:text-[#E7C47D] cursor-pointer"
              aria-label="Close lightbox">
              <X className="h-5 w-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrevPost}
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] cursor-pointer"
                  aria-label="Previous post">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goToNextPost}
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] cursor-pointer"
                  aria-label="Next post">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="relative flex min-h-[320px] max-h-[72vh] items-center justify-center overflow-hidden bg-[#080706]">
              {activeFailed && activeItem.permalink ? (
                <div className="mx-auto w-full max-w-md p-4">
                  <InstagramEmbedBox
                    permalink={activeItem.permalink}
                    isReady={Boolean(embedReadyIds[activeItem.id])}
                    onReady={() => markEmbedReady(activeItem.id)}
                  />
                </div>
              ) : (
                <>
                  {!lightboxLoaded && (
                    <div className="absolute inset-0 z-10">
                      <CardLoadingOverlay label="Loading Image..." />
                    </div>
                  )}
                  <img
                    src={currentImage}
                    alt={`${activeItem.title} (${slideIndex + 1} of ${activeImages.length})`}
                    onLoad={() => setLightboxLoaded(true)}
                    onError={() => {
                      markImageFailed(activeItem.id);
                      setLightboxLoaded(true);
                    }}
                    className={`mx-auto max-h-[72vh] w-full object-contain transition-opacity duration-300 ${
                      lightboxLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </>
              )}

              {!activeFailed && activeImages.length > 1 && (
                <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-2">
                  {activeImages.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setLightboxLoaded(false);
                        setSlideIndex(i);
                      }}
                      aria-label={`View photo ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        i === slideIndex
                          ? "w-7 bg-[#E7C47D]"
                          : "w-2.5 bg-[#F7F3EB]/45 hover:bg-[#F7F3EB]/75"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-[#C99A4A]/25 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-xl font-semibold text-[#F7F3EB] sm:text-2xl">
                    {activeItem.title}
                  </h3>
                  {activeImages.length > 1 && (
                    <span className="rounded-full border border-[#C99A4A]/40 px-2.5 py-0.5 text-[11px] text-[#E7C47D]">
                      {slideIndex + 1} / {activeImages.length}
                    </span>
                  )}
                </div>
                {activeItem.caption && (
                  <p className="mt-1.5 text-sm text-[#B5AA98]">
                    {activeItem.caption}
                  </p>
                )}
              </div>

              {activeItem.permalink && (
                <a
                  href={activeItem.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E7C47D]/50 bg-[#1A1612] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C47D] transition hover:border-[#E7C47D]">
                  View on Instagram
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <AppointmentCTA />
    </PageLayout>
  );
}

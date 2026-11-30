"use client";

import {
  Skeleton,
  SkeletonArticle,
  SkeletonAvatar,
  SkeletonBadge,
  SkeletonButton,
  SkeletonCalendar,
  SkeletonCard,
  SkeletonCarousel,
  SkeletonChart,
  SkeletonChat,
  SkeletonDashboard,
  SkeletonFile,
  SkeletonForm,
  SkeletonGallery,
  SkeletonGroup,
  SkeletonHeading,
  SkeletonIcon,
  SkeletonImage,
  SkeletonInput,
  SkeletonList,
  SkeletonMessage,
  SkeletonNavbar,
  SkeletonNotification,
  SkeletonPage,
  SkeletonPost,
  SkeletonProduct,
  SkeletonProfile,
  SkeletonSettings,
  SkeletonSidebar,
  SkeletonTable,
  SkeletonText,
  type SkeletonAnimation,
} from "@dsnewline/ui";
import type { SectionPreview } from "@/components/component-section-previews";

const animations: SkeletonAnimation[] = [
  "pulse",
  "shimmer",
  "wave",
  "fade",
  "breathing",
  "none",
];

export function getSkeletonSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <div className="w-full max-w-sm">
          <SkeletonCard />
        </div>
      ),
    },
    primitives: {
      preview: (
        <SkeletonGroup animation="shimmer" className="w-full max-w-md" gap={16}>
          <div className="dsn-skeleton-row">
            <SkeletonAvatar />
            <SkeletonIcon />
            <SkeletonBadge />
            <SkeletonButton />
          </div>
          <SkeletonHeading />
          <SkeletonText lines={3} />
          <SkeletonInput />
          <SkeletonImage aspectRatio="21 / 9" />
        </SkeletonGroup>
      ),
      code: `<SkeletonAvatar />
<SkeletonText lines={3} />
<SkeletonImage aspectRatio="16 / 9" />`,
    },
    text: {
      preview: (
        <div className="w-full max-w-md space-y-4">
          <SkeletonHeading level={1} />
          <SkeletonText lines={4} lastLineWidth="48%" />
        </div>
      ),
      code: `<SkeletonHeading level={1} />
<SkeletonText lines={4} lastLineWidth="48%" />`,
    },
    animations: {
      preview: (
        <div className="grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
          {animations.map((animation) => (
            <SkeletonGroup key={animation} animation={animation} gap={8} className="rounded-lg border border-border p-3">
              <div className="text-[11px] text-muted-foreground">{animation}</div>
              <Skeleton width="100%" height={14} />
              <Skeleton width="70%" height={14} />
              <Skeleton width="40%" height={14} />
            </SkeletonGroup>
          ))}
        </div>
      ),
      code: `<SkeletonGroup animation="wave">
  <Skeleton />
  <Skeleton />
</SkeletonGroup>`,
    },
    group: {
      preview: (
        <SkeletonGroup animation="wave" className="w-full max-w-sm rounded-lg border border-border p-4">
          <div className="dsn-skeleton-row">
            <SkeletonAvatar />
            <div className="dsn-skeleton-stack is-grow">
              <Skeleton width="45%" />
              <Skeleton width="70%" size="sm" />
            </div>
          </div>
          <SkeletonText lines={3} />
        </SkeletonGroup>
      ),
      code: `<SkeletonGroup animation="wave">…</SkeletonGroup>`,
    },
    card: {
      preview: <SkeletonCard className="w-full max-w-sm" />,
      code: `<SkeletonCard withImage withAvatar />`,
    },
    profile: {
      preview: <SkeletonProfile className="w-full max-w-md" />,
      code: `<SkeletonProfile />`,
    },
    table: {
      preview: <SkeletonTable rows={4} columns={4} className="w-full" />,
      code: `<SkeletonTable rows={4} columns={4} />`,
    },
    list: {
      preview: <SkeletonList count={4} className="w-full max-w-sm" />,
      code: `<SkeletonList count={4} />`,
    },
    chat: {
      preview: <SkeletonChat count={5} className="w-full max-w-sm" />,
      code: `<SkeletonChat count={5} />`,
    },
    message: {
      preview: <SkeletonMessage count={4} className="w-full max-w-sm" />,
      code: `<SkeletonMessage count={4} />`,
    },
    post: {
      preview: <SkeletonPost className="w-full max-w-sm" />,
      code: `<SkeletonPost />`,
    },
    article: {
      preview: <SkeletonArticle className="w-full max-w-md" />,
      code: `<SkeletonArticle />`,
    },
    product: {
      preview: <SkeletonProduct className="w-full max-w-xs" />,
      code: `<SkeletonProduct />`,
    },
    gallery: {
      preview: <SkeletonGallery count={6} columns={3} className="w-full max-w-md" />,
      code: `<SkeletonGallery count={6} columns={3} />`,
    },
    carousel: {
      preview: <SkeletonCarousel count={3} className="w-full" />,
      code: `<SkeletonCarousel count={3} />`,
    },
    form: {
      preview: <SkeletonForm fields={3} className="w-full max-w-sm" />,
      code: `<SkeletonForm fields={3} />`,
    },
    settings: {
      preview: <SkeletonSettings className="w-full max-w-sm" />,
      code: `<SkeletonSettings />`,
    },
    sidebar: {
      preview: <SkeletonSidebar items={6} />,
      code: `<SkeletonSidebar items={6} />`,
    },
    navbar: {
      preview: <SkeletonNavbar className="w-full" />,
      code: `<SkeletonNavbar />`,
    },
    dashboard: {
      preview: <SkeletonDashboard className="w-full" />,
      code: `<SkeletonDashboard />`,
    },
    chart: {
      preview: (
        <div className="grid w-full max-w-2xl gap-3 md:grid-cols-3">
          <SkeletonChart type="bar" />
          <SkeletonChart type="line" />
          <SkeletonChart type="pie" />
        </div>
      ),
      code: `<SkeletonChart type="bar" />
<SkeletonChart type="line" />
<SkeletonChart type="pie" />`,
    },
    calendar: {
      preview: <SkeletonCalendar />,
      code: `<SkeletonCalendar />`,
    },
    file: {
      preview: <SkeletonFile className="w-full max-w-sm" />,
      code: `<SkeletonFile />`,
    },
    notification: {
      preview: <SkeletonNotification count={4} className="w-full max-w-sm" />,
      code: `<SkeletonNotification count={4} />`,
    },
    page: {
      preview: <SkeletonPage className="w-full" />,
      code: `<SkeletonPage />`,
    },
    loading: {
      preview: (
        <SkeletonGroup loading className="w-full max-w-sm rounded-lg border border-border p-4">
          <SkeletonHeading />
          <SkeletonText lines={2} />
          <p className="pt-2 text-xs text-muted-foreground">
            {ru
              ? "loading={false} покажет children"
              : "loading={false} reveals children"}
          </p>
        </SkeletonGroup>
      ),
      code: `<Skeleton loading={isLoading}>
  <RealContent />
</Skeleton>`,
    },
  };
}

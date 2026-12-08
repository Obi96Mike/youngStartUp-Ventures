/**
 * Future external-review contract. This module does not fetch or publish data.
 * Keep these provider-native records separate from the editorial TestimonialFeed.
 * Credentials belong in a future server-only adapter, never in this public DTO.
 */
export interface ExternalReview<Provider extends string = string> {
  readonly provider: Provider;
  readonly providerReviewId: string;
  readonly authorDisplayName: string;
  readonly title: string | null;
  /** Preserve the provider's published wording; render as escaped text. */
  readonly text: string;
  readonly reviewUrl: string;
  readonly language: string | null;
  readonly createdAt: string;
  readonly updatedAt: string | null;
  readonly experienceDate: string | null;
}

export interface ReviewSelection {
  readonly kind: 'all' | 'latest' | 'filtered' | 'curated';
  /** Visible wording explaining which reviews the visitor is seeing. */
  readonly disclosure: string;
}

export interface ExternalReviewSnapshot<Review extends ExternalReview = ExternalReview> {
  readonly schemaVersion: 1;
  readonly provider: Review['provider'];
  readonly businessProfileUrl: string;
  /** Canonical UTC timestamps produced with Date#toISOString(). */
  readonly fetchedAt: string;
  readonly expiresAt: string;
  readonly selection: ReviewSelection;
  readonly reviews: readonly Review[];
}

export type TrustpilotStars = 1 | 2 | 3 | 4 | 5;

export interface TrustpilotReview extends ExternalReview<'trustpilot'> {
  readonly businessUnitId: string;
  readonly stars: TrustpilotStars;
}

export interface TrustpilotAggregate {
  /** Official business-level values, never calculated from the displayed sample. */
  readonly trustScore: number | null;
  readonly starRating: number | null;
  readonly totalReviewCount: number;
}

export interface TrustpilotReviewSnapshot extends ExternalReviewSnapshot<TrustpilotReview> {
  readonly businessUnitId: string;
  readonly aggregate: TrustpilotAggregate | null;
}

export type TrustpilotIntegrationConfiguration =
  | {
      readonly provider: 'trustpilot';
      readonly enabled: false;
      readonly businessUnitId: null;
      readonly businessProfileUrl: null;
    }
  | {
      readonly provider: 'trustpilot';
      readonly enabled: true;
      readonly businessUnitId: string;
      readonly businessProfileUrl: string;
      readonly mode: 'official-widget' | 'server-api';
    };

/** No account, business identity or integration has been configured. */
export const trustpilotIntegration = Object.freeze({
  provider: 'trustpilot',
  enabled: false,
  businessUnitId: null,
  businessProfileUrl: null,
} satisfies TrustpilotIntegrationConfiguration);

export const TRUSTPILOT_CONTENT_MAX_AGE_MS = 24 * 60 * 60 * 1000;
export const TRUSTPILOT_RECOMMENDED_REFRESH_MS = 60 * 60 * 1000;
export const TRUSTPILOT_DELETION_CHECK_MAX_INTERVAL_MS = 28 * 24 * 60 * 60 * 1000;

export type ReviewSnapshotFreshness = 'fresh' | 'stale' | 'future' | 'invalid';

function canonicalUtcInstant(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const instant = new Date(value).getTime();
  return Number.isFinite(instant) && new Date(instant).toISOString() === value ? instant : null;
}

/**
 * A pure display freshness gate, not validation of a provider's full payload.
 * A future adapter must validate and project public fields before publishing a
 * snapshot. A later expiry supplied by a feed cannot bypass the age limit.
 */
export function reviewSnapshotFreshness(
  value: unknown,
  maxAgeMs: number,
  now: number = Date.now(),
): ReviewSnapshotFreshness {
  if (!Number.isFinite(now) || !Number.isFinite(maxAgeMs) || maxAgeMs <= 0 ||
      value === null || typeof value !== 'object' || Array.isArray(value)) return 'invalid';

  const snapshot = value as Record<string, unknown>;
  const fetchedAt = canonicalUtcInstant(snapshot.fetchedAt);
  const expiresAt = canonicalUtcInstant(snapshot.expiresAt);
  if (fetchedAt === null || expiresAt === null || expiresAt <= fetchedAt) return 'invalid';
  if (fetchedAt > now) return 'future';
  if (now >= expiresAt || now - fetchedAt >= maxAgeMs) return 'stale';
  return 'fresh';
}

export function trustpilotSnapshotFreshness(value: unknown, now: number = Date.now()): ReviewSnapshotFreshness {
  return reviewSnapshotFreshness(value, TRUSTPILOT_CONTENT_MAX_AGE_MS, now);
}

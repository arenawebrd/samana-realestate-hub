import { listings, type Listing } from './listings';

/**
 * Public directory visibility.
 *
 * Only paying / featured partners are rendered on the public site. Remove a slug
 * here and its profile, cards, map pins and static page disappear on the next build.
 * The full CSV dataset stays in listings.ts so profiles can be re-enabled at any time.
 */
export const partnerSlugs: string[] = ['ff-real-estate'];

const partnerSet = new Set(partnerSlugs);

const sortPartners = (items: Listing[]) =>
  [...items].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      b.rating - a.rating ||
      b.reviewCount - a.reviewCount ||
      a.name.localeCompare(b.name),
  );

export const partnerListings: Listing[] = sortPartners(
  listings.filter((listing) => partnerSet.has(listing.slug)),
);

export function getPartnerListings(): Listing[] {
  return partnerListings;
}

export function getPartnerBySlug(slug: string): Listing | undefined {
  return partnerListings.find((listing) => listing.slug === slug);
}

export function getPartnerListingsByLocation(locationSlug: string): Listing[] {
  return partnerListings.filter((listing) => listing.locationSlug === locationSlug);
}

export function getPartnerListingsByCategory(categorySlug: string): Listing[] {
  return partnerListings.filter((listing) => listing.categorySlug === categorySlug);
}

export function getPartnerListingsByLocationAndCategory(
  locationSlug: string,
  categorySlug: string,
): Listing[] {
  return partnerListings.filter(
    (listing) =>
      listing.locationSlug === locationSlug && listing.categorySlug === categorySlug,
  );
}

export function getRelatedPartnerListings(listing: Listing, limit = 3): Listing[] {
  const sameCategory = partnerListings.filter(
    (item) => item.slug !== listing.slug && item.categorySlug === listing.categorySlug,
  );
  const sameLocation = partnerListings.filter(
    (item) =>
      item.slug !== listing.slug &&
      item.locationSlug === listing.locationSlug &&
      item.categorySlug !== listing.categorySlug,
  );
  const rest = partnerListings.filter(
    (item) =>
      item.slug !== listing.slug &&
      item.categorySlug !== listing.categorySlug &&
      item.locationSlug !== listing.locationSlug,
  );
  return [...sameCategory, ...sameLocation, ...rest].slice(0, limit);
}

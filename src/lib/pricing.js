/**
 * SaaSSkul-Didital Marketplace Pricing Engine
 * Default: 19.99
 * Qualified Vendor (5+ certifications):
 *   - Platform product: 4.99
 *   - Other vendor product: 9.99
 */
export function calculatePrice(userProfile, product) {
  const BASE_PRICE = 19.99;
  const QUALIFIED_VENDOR_PLATFORM_PRICE = 4.99;
  const QUALIFIED_VENDOR_OTHER_PRICE = 9.99;

  // 1. If not a logged-in vendor or not qualified, return base price
  if (!userProfile || userProfile.role !== 'vendor' || !userProfile.is_qualified) {
    return BASE_PRICE;
  }

  // 2. If qualified vendor
  if (product.is_platform_owned) {
    return QUALIFIED_VENDOR_PLATFORM_PRICE;
  }

  return QUALIFIED_VENDOR_OTHER_PRICE;
}

export function calculateRevenueSplit(amount, isPlatformOwned) {
  if (isPlatformOwned) {
    return { platform: amount, vendor: 0 };
  }
  const platformFee = amount * 0.15;
  const vendorShare = amount * 0.85;
  return { platform: platformFee, vendor: vendorShare };
}

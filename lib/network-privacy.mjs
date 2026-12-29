export function isVerifiedPageLoad({ status, pathMatches, hasHeading, hasFooter }) {
  return (status === 200 || status === 304) && pathMatches && hasHeading && hasFooter;
}

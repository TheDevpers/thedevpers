/** Real photos for the Services page (Unsplash licence) - see assets/images/services/photos/README.md */
const PHOTO_FILES = import.meta.glob("../../assets/images/services/photos/*.jpg", {
  eager: true,
  import: "default",
});
export const photo = (name) => PHOTO_FILES[`../../assets/images/services/photos/${name}.jpg`];
const SERVICE_KEYS = [
  "01-business-websites",
  "02-web-apps",
  "03-online-stores",
  "04-mobile-apps",
  "05-ui-ux-design",
  "06-cloud-hosting",
  "07-digital-marketing",
  "08-cyber-security",
  "09-seo",
  "10-animation-motion",
  "11-video-editing",
];
/** each service: its main photo + two more (01b, 01c ...) - the tile slowly moves between them */
export const SERVICE_PHOTOS = SERVICE_KEYS.map((k) => [
  photo(k),
  photo(`${k.slice(0, 2)}b`),
  photo(`${k.slice(0, 2)}c`),
]);

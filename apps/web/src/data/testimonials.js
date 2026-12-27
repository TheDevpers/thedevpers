/**
 * Client testimonials (Home and About). One entry per client.
 *
 * To add a real testimonial, fill in:
 *   video  – the client's video, e.g. import bathnroomVideo from "../assets/videos/testimonials/bathnroom.mp4"
 *   quote  – what the client said, in their own words
 *   person – who said it, and role – their job title
 *   photo  – card picture; now a stock photo from assets/images/services/photos, swap in a
 *            real screenshot of the client's project when you have one
 * Until a video is added, Home and the pop-up say that it is coming soon.
 * Nothing here is invented: empty fields are simply not shown.
 */
export const TESTIMONIALS = [
  {
    name: "Bathnroom",
    photo: "01-business-websites", // stock photo (Unsplash) until a real project screenshot is added
    service: "Website & Software Development",
    kind: "Bathroom products website",
    story:
      "A website for a bathroom products business, made to show the range clearly and turn visitors into enquiries.",
  },
  {
    name: "Hehsnoozy Media",
    photo: "07-digital-marketing", // stock photo (Unsplash) until a real project screenshot is added
    service: "Digital Marketing",
    kind: "Media & content",
    story: "Digital marketing for a media and content brand, growing its reach across social channels.",
  },
  {
    name: "Lalit Clothing Brand",
    photo: "03-online-stores", // stock photo (Unsplash) until a real project screenshot is added
    service: "Website & Software Development",
    kind: "Clothing brand store",
    story:
      "An online store for a clothing brand, built so customers can browse the collection and order easily.",
  },
  {
    name: "Paperwork",
    photo: "x5-team", // stock photo (Unsplash) until a real project screenshot is added
    service: "Multiple services",
    kind: "Website, marketing & support",
    story:
      "Website, marketing and ongoing support under one team, so the business has one partner for all of it.",
  },
  {
    name: "Junkiri Guest House",
    photo: "09c", // stock photo (Unsplash) until a real project screenshot is added
    service: "Website & Software Development",
    kind: "Guest house website",
    story:
      "A website for a guest house, showing the rooms and making it simple for guests to get in touch and book.",
  },
  {
    name: "Kishan Group",
    photo: "x1-macbook", // stock photo (Unsplash) until a real project screenshot is added
    service: "Website & Software Development",
    kind: "Company website",
    story: "A company website that presents the group's businesses clearly and professionally.",
  },
  {
    name: "Herbsteak",
    photo: "07b", // stock photo (Unsplash) until a real project screenshot is added
    service: "Digital Marketing",
    kind: "Brand & social media",
    story:
      "Brand and social media marketing, keeping the brand's look and voice consistent everywhere it posts.",
  },
].map((t) => ({ person: "", role: "", quote: "", video: null, ...t }));

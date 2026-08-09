This folder now holds real LTBL programme photos, wired up in
lib/site-data.ts (see the GALLERY_IMAGES array and the IMAGES object for
hero/about/programme/testimonial slots).

To add more photos to the gallery grid:
  1. Drop the file in here.
  2. Add a new entry to GALLERY_IMAGES in lib/site-data.ts:
       { seed: "some-unique-id", alt: "Describe the photo", src: "/images/gallery/your-file.jpg" }
  3. That's it — it shows up in the grid immediately ("Load more" reveals
     six at a time, however many entries there are).

To replace an existing photo, just overwrite the `src` path on its entry.

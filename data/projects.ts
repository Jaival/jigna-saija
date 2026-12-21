export type ProjectType = 'architecture' | 'interior';

/**
 * One project as written by hand. Its photos are every file in
 * `public/images/<dir>/`, sorted by the number in the file name.
 */
export type ProjectEntry = {
  id: string;
  title: string;
  year: number;
  type: ProjectType;
  /** Photo folder, relative to `public/images/`. */
  dir: string;
  /** File name of the cover photo. Defaults to the lowest-numbered photo. */
  cover?: string;
  /** City shown on the project page when known. */
  location?: string;
};

/**
 * Same-year projects keep this order on the site.
 *
 * An id is the project URL (`/projects/<id>`). To rename one, add a redirect
 * from the old id in `redirects()` in next.config.js so old links keep working.
 */
export const projectEntries = [
  {
    id: 'patel-farm',
    title: 'Patel Farm',
    year: 2022,
    type: 'interior',
    dir: 'interior_projects/patel_farm',
  },
  {
    id: 'mr-hiren-patel',
    title: 'Mr. Hiren Patel',
    year: 2026,
    type: 'interior',
    dir: 'interior_projects/mr_hiren_patel',
  },
  {
    id: 'mr-jhalan-office-2019',
    title: 'Mr. Jhalan Office',
    year: 2019,
    type: 'interior',
    dir: 'interior_projects/mr_jhalan_office_2019',
  },
  {
    id: 'mr-jhalan-office-2026',
    title: 'Mr. Jhalan Office',
    year: 2026,
    type: 'interior',
    dir: 'interior_projects/mr_jhalan_office_2026',
  },
  {
    id: 'mr-kundeliya-kolkata',
    title: 'Mr. Kundeliya, Kolkata',
    year: 2022,
    type: 'interior',
    dir: 'interior_projects/mr_kundeliya_kolkata',
    location: 'Kolkata',
  },
  {
    id: 'mr-rakesh',
    title: 'Mr. Rakesh',
    year: 2017,
    type: 'interior',
    dir: 'interior_projects/mr_rakesh',
  },
  {
    id: 'mr-singhvi',
    title: 'Mr. Singhvi',
    year: 2026,
    type: 'interior',
    dir: 'interior_projects/mr_singhvi',
  },
  {
    id: 'shekhani-office',
    title: 'Shekhani Office',
    year: 2024,
    type: 'interior',
    dir: 'interior_projects/shekhani_office',
  },
  {
    id: 'showroom',
    title: 'Showroom',
    year: 2024,
    type: 'interior',
    dir: 'interior_projects/showroom',
  },
  {
    id: 'noorani-residence',
    title: 'Noorani Residence',
    year: 2024,
    type: 'interior',
    dir: 'interior_projects/noorani_residence_pics',
  },
  {
    id: 'office-at-navaratna',
    title: 'Office at Navaratna',
    year: 2024,
    type: 'interior',
    dir: 'interior_projects/office_at_navaratna_ahmedabad_pics',
  },
  {
    id: 'mr-jain',
    title: 'Mr. Jain',
    year: 2023,
    type: 'interior',
    dir: 'interior_projects/mr_jain_site_pics',
  },
  {
    id: 'a-small-banquet',
    title: 'A Small Banquet',
    year: 2022,
    type: 'interior',
    dir: 'interior_projects/a_small_banquet',
  },
  {
    id: 'mr-bhadoria-site',
    title: 'Mr. Bhadoria Site',
    year: 2021,
    type: 'interior',
    dir: 'interior_projects/mr_bhadoria_site',
    cover: 'mr_bhadoria_site_pic_22.jpg',
  },
  {
    id: 'miscellaneous-site',
    title: 'Miscellaneous Site',
    year: 2021,
    type: 'interior',
    dir: 'interior_projects/best_site_pics',
  },
  {
    id: 'mr-sadhwani-site',
    title: 'Mr. Sadhwani Site',
    year: 2018,
    type: 'interior',
    dir: 'interior_projects/mr_sadhwani_site_pic',
  },
  {
    id: 'guruji-site',
    title: 'Mr. Divyang Site',
    year: 2011,
    type: 'interior',
    dir: 'interior_projects/guruji_site_pics',
  },
  {
    id: 'rajivbhai-site',
    title: 'Rajivbhai Site',
    year: 2010,
    type: 'interior',
    dir: 'interior_projects/rajivbhai_site_pics',
    cover: 'rajivbhai_site_pic_28.jpg',
  },
  {
    id: 'mr-rathi-site',
    title: 'Mr. Rathi Site',
    year: 2009,
    type: 'interior',
    dir: 'interior_projects/mr_rathi_site_pic',
    cover: 'mr_rathi_site_pic_7.jpg',
  },
  {
    id: 'book-stall',
    title: 'Book Stall',
    year: 2008,
    type: 'interior',
    dir: 'interior_projects/book_stall_pics',
  },
  {
    id: 'mr-babulal-jain',
    title: 'Mr. Babulal Jain',
    year: 2025,
    type: 'architecture',
    dir: 'architecture_projects/mr_babulal_jain',
  },
  {
    id: 'mr-dilip-jain',
    title: 'Mr. Dilip Jain',
    year: 2023,
    type: 'architecture',
    dir: 'architecture_projects/mr_dilip_jain',
  },
  {
    id: 'avdheshbhai-bungalow',
    title: 'Avdheshbhai Bungalow',
    year: 2024,
    type: 'architecture',
    dir: 'architecture_projects/avdhesh_bhai_bunglow',
  },
  {
    id: 'mr-singhi',
    title: 'Mr. Singhi',
    year: 2023,
    type: 'architecture',
    dir: 'architecture_projects/mr_singhi',
  },
  {
    id: 'sunjay-bhai',
    title: 'Sunjay Bhai',
    year: 2023,
    type: 'architecture',
    dir: 'architecture_projects/sunjay_bhai',
  },
  {
    id: 'farm-house',
    title: 'Farm House',
    year: 2022,
    type: 'architecture',
    dir: 'architecture_projects/project_pic_1',
  },
  {
    id: 'bungalow-at-bopal',
    title: 'Bungalow at Bopal',
    year: 2022,
    type: 'architecture',
    dir: 'architecture_projects/bungalow_at_bopal',
  },
  {
    id: 'varsoda-site',
    title: 'Varsoda Site',
    year: 2012,
    type: 'architecture',
    dir: 'architecture_projects/varsoda_site_pics',
    cover: 'varsoda_site_pic_7.jpg',
  },
] as const satisfies readonly ProjectEntry[];

export type ProjectId = (typeof projectEntries)[number]['id'];

export const typeLabel: Record<ProjectType, string> = {
  architecture: 'Architecture',
  interior: 'Interior',
};

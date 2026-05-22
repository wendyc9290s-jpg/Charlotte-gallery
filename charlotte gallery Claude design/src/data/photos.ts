// Charlotte Gallery — photo manifest
// Drop image files into /public/photos/ and reference them by filename here.
// Orientation is used by the layout to decide column span and aspect.

export type Orientation = "portrait" | "landscape" | "square";

export interface Photo {
  id: string;
  src: string;          // e.g. "/photos/01.jpg"
  title: string;        // "Untitled" is fine — keep it quiet
  location: string;     // "Singapore"
  date: string;         // "2026" or "March 2026"
  orientation: Orientation;
  /** Optional. If present, used as a chapter pull-quote near the photo. */
  caption?: string;
  /** Optional. Layout hint — "anchor" photos render larger. */
  weight?: "anchor" | "default" | "isolated";
}

export const photos: Photo[] = [
  {
    id: "p01",
    src: "/photos/01.jpg",
    title: "Untitled",
    location: "Singapore",
    date: "2026",
    orientation: "portrait",
    weight: "default",
  },
  {
    id: "p02",
    src: "/photos/02.jpg",
    title: "Late afternoon, MRT",
    location: "Singapore",
    date: "January 2026",
    orientation: "landscape",
    weight: "anchor",
  },
  {
    id: "p03",
    src: "/photos/03.jpg",
    title: "Untitled",
    location: "Kyoto",
    date: "November 2025",
    orientation: "portrait",
    weight: "isolated",
  },
  {
    id: "p04",
    src: "/photos/04.jpg",
    title: "Curtain",
    location: "Lisbon",
    date: "August 2025",
    orientation: "square",
    weight: "default",
  },
  {
    id: "p05",
    src: "/photos/05.jpg",
    title: "Untitled",
    location: "Kyoto",
    date: "November 2025",
    orientation: "landscape",
    weight: "default",
  },
  {
    id: "p06",
    src: "/photos/06.jpg",
    title: "Her hands",
    location: "Hanoi",
    date: "May 2025",
    orientation: "portrait",
    weight: "anchor",
  },
  {
    id: "p07",
    src: "/photos/07.jpg",
    title: "Untitled",
    location: "Taipei",
    date: "2024",
    orientation: "square",
    weight: "isolated",
  },
  {
    id: "p08",
    src: "/photos/08.jpg",
    title: "Window, 6:14am",
    location: "Seoul",
    date: "March 2025",
    orientation: "portrait",
    weight: "default",
  },
  {
    id: "p09",
    src: "/photos/09.jpg",
    title: "Untitled",
    location: "Naoshima",
    date: "October 2025",
    orientation: "landscape",
    weight: "anchor",
  },
  {
    id: "p10",
    src: "/photos/10.jpg",
    title: "A small room",
    location: "Paris",
    date: "February 2025",
    orientation: "portrait",
    weight: "default",
  },
  {
    id: "p11",
    src: "/photos/11.jpg",
    title: "Untitled",
    location: "Singapore",
    date: "2026",
    orientation: "square",
    weight: "isolated",
  },
  {
    id: "p12",
    src: "/photos/12.jpg",
    title: "Rain, Marina South",
    location: "Singapore",
    date: "April 2026",
    orientation: "landscape",
    weight: "default",
  },
  {
    id: "p13",
    src: "/photos/13.jpg",
    title: "Untitled",
    location: "Reykjavík",
    date: "July 2024",
    orientation: "portrait",
    weight: "anchor",
  },
  {
    id: "p14",
    src: "/photos/14.jpg",
    title: "Lemon, kitchen table",
    location: "Lisbon",
    date: "August 2025",
    orientation: "square",
    weight: "default",
  },
  {
    id: "p15",
    src: "/photos/15.jpg",
    title: "Untitled",
    location: "Kyoto",
    date: "November 2025",
    orientation: "portrait",
    weight: "isolated",
  },
  {
    id: "p16",
    src: "/photos/16.jpg",
    title: "Untitled",
    location: "Taipei",
    date: "2024",
    orientation: "landscape",
    weight: "default",
  },
  {
    id: "p17",
    src: "/photos/17.jpg",
    title: "Sister, sleeping",
    location: "Singapore",
    date: "December 2025",
    orientation: "portrait",
    weight: "anchor",
  },
  {
    id: "p18",
    src: "/photos/18.jpg",
    title: "Untitled",
    location: "Hanoi",
    date: "May 2025",
    orientation: "square",
    weight: "default",
  },
];

/**
 * The tutorial videos on /tutorials, on Courtpath's YouTube channel (youtube.com/@courtpath5002). The page shows
 * them (components/TutorialVideos.tsx) and gives them to search engines as VideoObject structured data
 * (app/tutorials/page.tsx), so the upload date and length must match YouTube's. Read from each video's
 * YouTube page on December 7, 2026. Titles here say what each video shows; the YouTube titles differ.
 */
export type TutorialVideo = {
  id: string;
  title: string;
  description: string;
  /** When the video was uploaded to YouTube (ISO 8601, with offset). */
  uploadDate: string;
  /** Length as ISO 8601, e.g. PT6M11S. */
  duration: string;
};

export const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    id: "hdPoZsmXMiU",
    title: "Filing a new case",
    description: "How to start a new lawsuit in a Utah court with Courtpath, from choosing the case type to submitting the filing.",
    uploadDate: "2026-02-16T10:07:01-08:00",
    duration: "PT6M11S",
  },
  {
    id: "AYp04iqrWZA",
    title: "Entering an appearance",
    description: "How to file an appearance of counsel for a party in an existing Utah case.",
    uploadDate: "2026-03-14T14:46:46-07:00",
    duration: "PT1M18S",
  },
  {
    id: "Omj00p2cW7Q",
    title: "Filing documents in an existing case",
    description: "How to submit documents to the Utah courts in a case you are already in.",
    uploadDate: "2026-02-16T11:23:31-08:00",
    duration: "PT1M24S",
  },
  {
    id: "Zwb_HFNLzwU",
    title: "Filing documents in a case: the longer walkthrough",
    description: "A fuller walkthrough of filing documents in a case. Recorded in 2020, so some screens look different now.",
    uploadDate: "2020-05-07T11:02:11-07:00",
    duration: "PT4M26S",
  },
];

export const youtubeThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

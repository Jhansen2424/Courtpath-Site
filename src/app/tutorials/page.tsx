import Navbar from "@/components/Navbar";
import TutorialsHero from "@/components/TutorialsHero";
import TutorialVideos from "@/components/TutorialVideos";
import Footer from "@/components/Footer";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { TUTORIAL_VIDEOS, youtubeThumbnail } from "@/content/tutorial-videos";

export const metadata = pageMetadata({
  title: "How to E-File in Utah: Video Tutorials | Courtpath",
  description:
    "Short videos on e-filing in Utah courts with Courtpath: file a new case, enter an appearance, and file documents in a case you are already in.",
  path: "/tutorials",
});

// The videos this page shows, as structured data, so search can show them as videos (the same text TutorialVideos shows)
const videosJsonLd = {
  "@context": "https://schema.org",
  "@graph": TUTORIAL_VIDEOS.map((video) => ({
    "@type": "VideoObject",
    name: `${video.title} | How to e-file in Utah with Courtpath`,
    description: video.description,
    thumbnailUrl: youtubeThumbnail(video.id),
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  })),
};

export default function TutorialsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videosJsonLd) }} />
      <Navbar />
      <TutorialsHero />
      <TutorialVideos />
      <Footer />
    </main>
  );
}

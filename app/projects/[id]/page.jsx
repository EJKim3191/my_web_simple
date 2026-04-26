export async function generateStaticParams() {
  return [
    { id: "3495feab3bfa80f7bf4ae85d64eccd96" },
    { id: "a495bbdede03465190c37c48c049e11c" },
    { id: "6585a568b98a470494021bc10631b83e" },
  ];
}

async function ProjectPage({ params }) {
  const pageId = (await params).id;
  return (
    <iframe
      src={`https://andykim3191.notion.site/ebd//${pageId}`}
      width="100%"
      height="800"
      frameborder="0"
      allowfullscreen
    />
  );
}

export default ProjectPage;

export function parseT(text: string) {
  // 정규표현식으로 태그별 분리
  const parts = text.split(/(\[bold\].*?\[\/bold\]|\[blue\].*?\[\/blue\])/g);

  return parts.map((part, index) => {
    if (part.startsWith("[bold]")) {
      return <strong key={index}>{part.replace(/\[\/?bold\]/g, "")}</strong>;
    }
    if (part.startsWith("[blue]")) {
      return (
        <span key={index} style={{ color: "blue", fontWeight: "bold" }}>
          {part.replace(/\[\/?blue\]/g, "")}
        </span>
      );
    }
    return part; // 일반 텍스트
  });
}

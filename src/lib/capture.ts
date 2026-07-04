import html2canvas from "html2canvas";
import JSZip from "jszip";

// 将 DOM 节点导出为图片 dataURL
export async function captureNode(
  node: HTMLElement,
  scale = 2
): Promise<string> {
  const canvas = await html2canvas(node, {
    scale,
    backgroundColor: null,
    useCORS: true,
    logging: false,
  });
  return canvas.toDataURL("image/png");
}

// 触发单张图片下载
export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// 批量打包为 zip 下载
export async function downloadAsZip(
  items: { filename: string; dataUrl: string }[],
  zipName: string
) {
  const zip = new JSZip();
  items.forEach(({ filename, dataUrl }) => {
    const base64 = dataUrl.split(",")[1];
    zip.file(filename, base64, { base64: true });
  });
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = zipName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// dataURL 转 blob（用于视频合成等）
export function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, base64] = dataUrl.split(",");
  const mime = meta.match(/:(.*?);/)?.[1] ?? "image/png";
  const bin = atob(base64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

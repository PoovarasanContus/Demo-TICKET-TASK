import { useEffect } from "react";

const IFRAME_SDK_SCRIPTS = [
  "https://unpkg.com/react@18/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js",
  "https://contus-rag.s3.ap-south-1.amazonaws.com/Rag_bot/knowledge/local_uploads/demo/chatbot_sdk.js?key=GY4WCOJSHE3DMM3DHAYDSYRRME4TAMTCGBSTCOA=&apiUrl=https://ragqa-chat.contus.us/rag-api"
];

export function ChatWidget() {
  useEffect(() => {
    const existingFrame = document.getElementById("chat-sdk-iframe") as HTMLIFrameElement | null;
    if (existingFrame) {
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.id = "chat-sdk-iframe";
    iframe.title = "Support Chat";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups");
    iframe.style.position = "fixed";
    iframe.style.bottom = "16px";
    iframe.style.right = "16px";
    iframe.style.width = "50%";
    iframe.style.minWidth = "600px";
    iframe.style.maxWidth = "50%";
    iframe.style.height = "85%";
    iframe.style.border = "0";
    iframe.style.background = "transparent";
    iframe.style.zIndex = "9999";
    document.body.appendChild(iframe);

    const iframeDocument = iframe.contentDocument;
    if (!iframeDocument) {
      return () => {
        iframe.remove();
      };
    }

    iframeDocument.open();
    iframeDocument.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <style>
            html, body {
              margin: 0;
              padding: 0;
              width: 100%;
              height: 100%;
              background: transparent;
              overflow: hidden;
            }
          </style>
        </head>
        <body></body>
      </html>
    `);
    iframeDocument.close();

    const loadScriptInFrame = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load: ${src}`));
        iframeDocument.body.appendChild(script);
      });

    const init = async () => {
      try {
        for (const src of IFRAME_SDK_SCRIPTS) {
          await loadScriptInFrame(src);
        }
      } catch (error) {
        console.error("Chat SDK load error:", error);
      }
    };

    init();

    return () => {
      iframe.remove();
    };
  }, []);

  return null;
}

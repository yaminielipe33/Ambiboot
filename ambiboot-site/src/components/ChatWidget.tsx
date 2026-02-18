import { useEffect } from "react";

export default function ChatWidget() {
  useEffect(() => {
    // Tawk.to example (replace YOUR_PROPERTY_ID)
    const s1 = document.createElement("script");
    s1.async = true;
    s1.src = "https://embed.tawk.to/YOUR_PROPERTY_ID/default";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    document.body.appendChild(s1);

    return () => {
      document.body.removeChild(s1);
    };
  }, []);

  return null;
}

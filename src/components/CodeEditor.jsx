import { useEffect, useState } from "react";
import "./CodeEditor.css";

function CodeEditor() {
  const code = "const passion = code + people;";
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedLength(code.length);
      return;
    }

    const timer = setInterval(() => {
      setTypedLength((previous) =>
        Math.min(previous + 1, code.length)
      );
    }, 90);

    const stopTimer = setTimeout(() => {
      clearInterval(timer);
    }, code.length * 90 + 100);

    return () => {
      clearInterval(timer);
      clearTimeout(stopTimer);
    };
  }, [code.length]);

  const tokens = [
    { text: "const", className: "code-keyword" },
    { text: " passion = ", className: "code-text" },
    { text: "code", className: "code-variable" },
    { text: " + ", className: "code-text" },
    { text: "people", className: "code-keyword" },
    { text: ";", className: "code-text" },
  ];

  let remaining = typedLength;

  return (
    <div className="code-editor">
      <div className="code-editor-header" aria-hidden="true">
        <div className="code-editor-dots">
          <span />
          <span />
          <span />
        </div>

        <span className="code-filename">aboutMe.js</span>
      </div>

      <div className="code-editor-body">
        <code aria-label={code}>
          <span aria-hidden="true">
            {tokens.map((token, index) => {
              const visible = token.text.slice(
                0,
                Math.max(0, remaining)
              );

              remaining -= token.text.length;

              return (
                <span key={index} className={token.className}>
                  {visible}
                </span>
              );
            })}

            <span className="code-cursor" />
          </span>
        </code>
      </div>
    </div>
  );
}

export default CodeEditor;
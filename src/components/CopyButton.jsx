import { useEffect, useRef, useState } from 'react';

// copies either the given text or the text of the element matched by `from`
export default function CopyButton({ text, from, children, ...rest }) {
  const [label, setLabel] = useState(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text ?? document.querySelector(from).textContent);
      setLabel('Copied ✓');
    } catch {
      setLabel('Select and copy manually');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel(null), 2000);
  }

  return <button type="button" {...rest} onClick={copy}>{label ?? children}</button>;
}

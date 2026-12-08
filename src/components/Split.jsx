import { memo } from 'react';

// Breaks a line of text into letters so it can be animated. Screen readers get the whole sentence.
function Split({ as: Tag = 'span', className, children }) {
  const words = children.split(' ');
  return (
    <Tag className={className} aria-label={children}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            {[...word].map((letter, k) => <span className="c" key={k}>{letter}</span>)}
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}

export default memo(Split);

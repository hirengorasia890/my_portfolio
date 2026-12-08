import { memo, Fragment } from 'react';

function Words({ className, children }) {
  return (
    <p className={className} data-words="">
      {children.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="word">{word}</span></Fragment>)}
    </p>
  );
}

export default memo(Words);

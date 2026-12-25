import React from 'react';

export default function SpecimenCard({ item, onInspect, onCopy }) {
  const Preview = item.component;

  return (
    <article className="specimen">
      <div className="specimen-head">
        <span className="specimen-path" title={item.folder}>
          <i className="bx bx-file-blank" aria-hidden="true" /> {item.folder.replace('src/library/', '')}
        </span>
        <span aria-hidden="true">MIT</span>
      </div>

      <div className="specimen-stage">
        <Preview />
      </div>

      <div className="specimen-body">
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="specimen-actions">
          <button
            type="button"
            className="mini-btn"
            onClick={() => onCopy(item.code, `${item.name} code copied`)}
          >
            <i className="bx bx-code-alt" aria-hidden="true" />
            Code
          </button>
          <button
            type="button"
            className="mini-btn"
            onClick={() => onCopy(item.prompt, `${item.name} prompt copied`)}
          >
            <i className="bx bxs-magic-wand" aria-hidden="true" />
            Prompt
          </button>
          <button
            type="button"
            className="mini-btn is-primary"
            onClick={() => onInspect(item)}
          >
            <i className="bx bx-expand-alt" aria-hidden="true" />
            Inspect
          </button>
        </div>
      </div>
    </article>
  );
}
